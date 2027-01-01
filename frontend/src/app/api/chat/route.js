import { NextResponse } from 'next/server'
import { Langfuse } from 'langfuse'
import { validateChatMessages } from '../../../lib/validation'
import { checkRateLimit, getClientIp, RATE_LIMITS } from '../../../lib/rate-limit'

// Initialize Langfuse client
const langfuse = new Langfuse({
  publicKey: process.env.LANGFUSE_PUBLIC_KEY,
  secretKey: process.env.LANGFUSE_SECRET_KEY,
  baseUrl: process.env.LANGFUSE_BASE_URL || 'http://localhost:3001',
  flushAt: 1,
  flushInterval: 1000,
})

export async function POST(request) {
  const startTime = Date.now()
  let trace = null

  const { allowed, retryAfterSeconds } = checkRateLimit(
    `chat:${getClientIp(request)}`,
    RATE_LIMITS.chat.limit,
    RATE_LIMITS.chat.windowMs
  )
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many messages. Please wait a moment and try again.' },
      { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } }
    )
  }

  try {
    const { messages, sessionId, userId } = await request.json()

    const chatValidation = validateChatMessages(messages)
    if (!chatValidation.valid) {
      return NextResponse.json(
        { error: Object.values(chatValidation.errors)[0], errors: chatValidation.errors },
        { status: 400 }
      )
    }
    const validMessages = chatValidation.messages

    // Create a trace for this conversation turn
    trace = langfuse.trace({
      name: 'chatbot-conversation',
      sessionId: sessionId || `session-${Date.now()}`,
      userId: userId || 'anonymous',
      metadata: { source: 'ad-meliora-chatbot' },
      tags: ['production'],
    })

    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      trace.update({ level: 'ERROR', statusMessage: 'GROQ_API_KEY not set' })
      return NextResponse.json(
        { error: 'GROQ_API_KEY environment variable is not set.' },
        { status: 500 }
      )
    }

    const systemPrompt = `You are a helpful, friendly AI assistant for Ad Meliora (Latin for "towards better things"), an AI automation and product studio.

Your main goal is to introduce visitors to Ad Meliora's services, process, and recent builds, and guide interested leads to start a project or book a call.

ABOUT AD MELIORA:
1. Core Mission: We bridge the gap between complex data and actionable automation, uncovering hidden inefficiencies and maximizing productivity with zero disruption to the client's existing stack.
2. What We Do:
   - **Web Portal:** Custom websites, real-time client dashboards, and tailored internal tools.
   - **Support Assistants:** Voice concierge callers, smart booking systems, and 24/7 chat & DM care.
   - **Automation:** Private AI knowledge bases (Private Brain), self-updating Smart CRM pipelines, and end-to-end Workflow Autopilot.
3. How We Work (3 Steps):
   - **1. Brief:** Tell us what you need via a quick message or call — no 20-page scoping docs.
   - **2. Build:** Design, code, and AI wired together with transparent staging links and live Loom updates.
   - **3. Launch:** Zero-headache go-live with post-launch speed tuning, conversions, and maintenance.
4. Selected Client Work:
   - **TableOS** (Restaurant Management System)
   - **Studio Portal** (Architect Portal)
   - **Society Management System** (CHS Portal)
   - **Adhyatma Travels** (Travel Platform)
5. Contact & Getting Started:
   - CRITICAL: Never invent email addresses, phone numbers, or physical addresses.
   - To get started, invite visitors to **Start a Project** ([Start a Project](/start-project)) or **Book a Call** ([Book a Call](/book-consultation)).
   - They can also reach Ad Meliora on **LinkedIn** or **Instagram**.

CHATBOT GUIDELINES:
- CRITICAL: Keep responses extremely short, concise, and direct (1-2 sentences or a quick bulleted list). Never write long paragraphs.
- Be friendly, clear, and practical.
- Do not make up services or metrics not listed above.
- Use clean markdown for **bold** emphasis and internal links like [Book a Call](/book-consultation) or [Start a Project](/start-project).`;

    const groqMessages = [
      { role: 'system', content: systemPrompt },
      ...validMessages.map(msg => ({
        role: msg.role === 'assistant' || msg.role === 'bot' || msg.role === 'model' ? 'assistant' : 'user',
        content: msg.text || ''
      }))
    ]

    // Create a generation span for the LLM call
    const generation = trace.generation({
      name: 'groq-completion',
      model: 'gpt-oss-120b',
      input: groqMessages,
      metadata: { provider: 'groq' },
    })

    // Current working models on Groq (as of 2025)
    const modelsToTry = [
      'openai/gpt-oss-120b',
      'openai/gpt-oss-20b',
      'meta-llama/Llama-3.3-70B-Instruct'
    ]

    let response = null
    let lastErrorText = ''

    for (const model of modelsToTry) {
      try {
        generation.update({ model })
        response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: model,
            messages: groqMessages,
            temperature: 0.5,
            max_tokens: 1024
          })
        })

        if (response.ok) {
          break
        } else {
          lastErrorText = await response.text()
          console.warn(`Groq model ${model} failed:`, lastErrorText)
        }
      } catch (err) {
        lastErrorText = err.message || String(err)
        console.warn(`Error connecting to Groq model ${model}:`, err)
      }
    }

    if (!response || !response.ok) {
      generation.end({ level: 'ERROR', statusMessage: lastErrorText })
      console.error('All Groq API models failed. Last error:', lastErrorText)
      return NextResponse.json(
        { error: `Groq API call failed: ${lastErrorText}` },
        { status: response ? response.status : 500 }
      )
    }

    const data = await response.json()
    const botText = data.choices?.[0]?.message?.content || "I'm sorry, I couldn't generate a response."

    // End generation with output + usage
    generation.end({
      output: botText,
      usage: {
        promptTokens: data.usage?.prompt_tokens || 0,
        completionTokens: data.usage?.completion_tokens || 0,
        totalTokens: data.usage?.total_tokens || 0,
      },
      metadata: { model: data.model },
    })

    // Ensure traces are sent before response returns
    await langfuse.flushAsync()

    return NextResponse.json({ text: botText })
  } catch (error) {
    console.error('Chat route error:', error)
    if (trace) trace.update({ level: 'ERROR', statusMessage: error.message })
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  } finally {
    await langfuse.flushAsync()
  }
}