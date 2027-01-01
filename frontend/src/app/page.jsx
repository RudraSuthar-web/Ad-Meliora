'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Footer from '../components/footer';
import Chatbot from '../components/chatbot';
import ActionModals from '../components/ActionModals';
import {
  CONTACT_CHANNELS,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from '../lib/contact';
import { FadeUp } from '../functions/fadeup';

/* Swap these paths when the individual mascot poses are added to /public/mascots */
const MASCOT = {
  wave: '/robot-mascot.png',
  laptop: '/robot-laptop-mascot.png',
  think: '/robot-think-mascot.png',
  sit: '/robot-sit-mascot.png',
  stand: '/robot-stand-mascot.png',
  jump: '/robot-jump-mascot.png',
};

const MARQUEE = [
  'AI WORKFLOWS',
  'CUSTOM LLM APPS',
  'NEXT-GEN AUTOMATIONS',
  'HIGH-CONVERTING LANDING PAGES',
  'PROTOTYPE TO PROD IN 7 DAYS',
  'FAST EXECUTION',
];

const SERVICES = [
  {
    icon: 'globe',
    title: 'WEB PORTAL',
    items: [
      {
        name: 'Custom Website',
        desc: 'High-converting sites built for speed, clarity, and brand recall.',
      },
      {
        name: 'Client Dashboards',
        desc: 'Clean, real-time portals where clients track progress effortlessly.',
      },
      {
        name: 'Internal Tools',
        desc: 'Tailored web apps that streamline ops and replace messy spreadsheets.',
      },
    ],
  },
  {
    icon: 'headset',
    title: 'SUPPORT ASSISTANTS',
    items: [
      {
        name: 'Voice Concierge',
        desc: 'Natural AI callers that answer questions and route leads instantly.',
      },
      {
        name: 'Smart Booking',
        desc: 'Automated scheduling that qualifies prospects and fills your calendar.',
      },
      {
        name: '24/7 Chat & DM care',
        desc: 'Always-on assistants resolving inquiries across web and socials.',
      },
    ],
  },
  {
    icon: 'gear',
    title: 'AUTOMATION',
    items: [
      {
        name: 'Private Brain',
        desc: 'Secure AI knowledge bases trained on your internal docs and SOPs.',
      },
      {
        name: 'Smart CRM',
        desc: 'Self-updating pipelines that tag, score, and follow up with every lead.',
      },
      {
        name: 'Workflow Autopilot',
        desc: 'End-to-end automations that eliminate repetitive busywork.',
      },
    ],
  },
];

const STEPS = [
  {
    n: 1,
    title: 'CONSULT',
    bubble: 'Understood!',
    desc: 'We listen first. You tell us the problem, and we figure out what\'s worth automating.',
  },
  {
    n: 2,
    title: 'ARCHITECT',
    bubble: 'Building...',
    desc: 'We design and build the AI or automation around your workflow, with staging links and live updates along the way.',
  },
  {
    n: 3,
    title: 'DEPLOY',
    bubble: 'Live Now!',
    desc: 'We launch it, train your team, and keep checking that it works as per your requirements.',
  },
];

const TEAM = [
  {
    initials: 'AG',
    name: 'ANGEL GOR',
    role: 'Founder | Product Designer',
    tilt: 'md:-rotate-[2.5deg] hover:rotate-0',
    instagram: 'https://www.instagram.com/its.angelgor',
    linkedin: 'https://www.linkedin.com/in/angel-gor/',
  },
  {
    initials: 'DM',
    name: 'DHAIRYA MEHTA',
    role: 'Co Founder | Forward Deployed Engineer',
    tilt: 'md:-rotate-[2.5deg] hover:rotate-0',
    instagram: 'https://www.instagram.com/dhairya.tech',
    linkedin: 'https://www.linkedin.com/in/dhairya--mehta/',
  },
  {
    initials: 'RS',
    name: 'RUDRA SUTHAR',
    role: 'Founding AI Engineer',
    tilt: 'md:-rotate-[1.5deg] hover:rotate-0',
    instagram: 'https://www.instagram.com/rudra.suthar_official',
    linkedin: 'https://www.linkedin.com/in/rudra-suthar-a77878316/',
  },
  {
    initials: 'HM',
    name: 'HARDIK MANIYAR',
    role: 'Frontend Devloper',
    tilt: 'md:-rotate-[0.5deg] hover:rotate-0',
    instagram: 'https://www.instagram.com/hardik_m1n9y1r',
    linkedin: 'https://www.linkedin.com/in/hardik-maniyar-319bb7326/',
  },
];

/* ─── Decorative SVG Helpers ─────────────────────────── */
const Sparkle = ({ className = '', fill = '#FFFFFF' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      d="M14 2C14.5 9.5 18.5 13.5 26 14C18.5 14.5 14.5 18.5 14 26C13.5 18.5 9.5 14.5 2 14C9.5 13.5 13.5 9.5 14 2Z"
      fill={fill}
      stroke="#141414"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const ServiceIcon = ({ type }) => {
  if (type === 'globe') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="19" stroke="#19C4EB" strokeWidth="2.6" />
        <ellipse cx="24" cy="24" rx="9" ry="19" stroke="#19C4EB" strokeWidth="2.4" />
        <path d="M6 19h36M6 29h36M24 5v38" stroke="#19C4EB" strokeWidth="2.2" />
      </svg>
    );
  }
  if (type === 'headset') {
    return (
      <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none" aria-hidden="true">
        <path d="M10 26v-3a14 14 0 0 1 28 0v3" stroke="#19C4EB" strokeWidth="4" strokeLinecap="round" />
        <rect x="6" y="22" width="8" height="14" rx="4" fill="#19C4EB" />
        <rect x="34" y="22" width="8" height="14" rx="4" fill="#19C4EB" />
        <path d="M36 35c0 5-5 7-11 7h-2" stroke="#19C4EB" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 flex-shrink-0" fill="none" aria-hidden="true">
      <path
        d="M20.5 6h7l1.2 4.8a13.5 13.5 0 0 1 3.7 1.5l4.3-2.5 5 5-2.5 4.3a13.5 13.5 0 0 1 1.5 3.7L45 24v7l-4.8 1.2a13.5 13.5 0 0 1-1.5 3.7l2.5 4.3-5 5-4.3-2.5a13.5 13.5 0 0 1-3.7 1.5L27 48h-7l-1.2-4.8a13.5 13.5 0 0 1-3.7-1.5l-4.3 2.5-5-5 2.5-4.3a13.5 13.5 0 0 1-1.5-3.7L2 30v-7l4.8-1.2a13.5 13.5 0 0 1 1.5-3.7L5.8 13.8l5-5 4.3 2.5a13.5 13.5 0 0 1 3.7-1.5L20.5 6Z"
        fill="#19C4EB"
        transform="translate(0.5 -2) scale(0.96)"
      />
      <circle cx="23.5" cy="24" r="7" fill="#FFFFFF" />
    </svg>
  );
};

const SocialSvg = ({ type }) => {
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.1" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    );
  }
  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
        <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.47 16.05C17.24 16.7 16.12 17.29 15.58 17.37C15.1 17.44 14.49 17.47 13.82 17.26C13.41 17.13 12.88 16.95 12.21 16.66C9.39 15.44 7.55 12.6 7.41 12.41C7.27 12.22 6.26 10.88 6.26 9.49C6.26 8.1 6.99 7.42 7.25 7.14C7.51 6.86 7.82 6.79 8.01 6.79C8.2 6.79 8.39 6.79 8.56 6.8C8.74 6.81 8.98 6.73 9.22 7.31C9.46 7.89 10.04 9.31 10.11 9.46C10.18 9.61 10.23 9.78 10.14 9.97C10.05 10.16 10 10.28 9.86 10.45C9.72 10.62 9.56 10.83 9.43 10.96C9.29 11.11 9.14 11.27 9.31 11.56C9.48 11.85 10.07 12.82 10.94 13.6C12.06 14.6 13.01 14.91 13.3 15.05C13.59 15.19 13.76 15.17 13.93 14.98C14.1 14.79 14.65 14.14 14.84 13.85C15.03 13.56 15.22 13.61 15.49 13.71C15.76 13.81 17.19 14.51 17.48 14.66C17.77 14.81 17.96 14.88 18.03 15C18.1 15.12 18.1 15.7 17.47 16.05Z" />
    </svg>
  );
};

const ThoughtBubble = ({ text }) => (
  <div className="pointer-events-none select-none z-20 absolute -top-6 -right-3 md:-right-4">
    <div className="relative bg-white border-[2.5px] border-ink rounded-full px-4 py-2 shadow-[3px_3px_0_#141414]">
      <span className="font-display text-sm md:text-base text-ink whitespace-nowrap leading-none">
        {text}
      </span>
      <span className="absolute -bottom-2.5 left-5 w-3 h-3 rounded-full bg-white border-2 border-ink" />
      <span className="absolute -bottom-[18px] left-3 w-2 h-2 rounded-full bg-white border-2 border-ink" />
    </div>
  </div>
);

const CurlyArrow = ({ className = '' }) => (
  <svg
    viewBox="0 0 56 46"
    fill="none"
    className={`hidden md:block pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M5 10C15 4 28 8 24 22C21 32 10 28 15 19C20 11 35 19 46 34"
      stroke="#19C4EB"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M5 10C15 4 28 8 24 22C21 32 10 28 15 19C20 11 35 19 46 34"
      stroke="#141414"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M36 33L48 36L46 24"
      stroke="#141414"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="#19C4EB"
    />
  </svg>
);

const LightningBolt = ({ className = '' }) => (
  <svg viewBox="0 0 96 128" className={className} aria-hidden="true">
    {/* White die-cut sticker outline */}
    <path
      d="M52 14L18 66H44L31 114L72 56H48L52 14Z"
      fill="#FFFFFF"
      stroke="#FFFFFF"
      strokeWidth="18"
      strokeLinejoin="round"
    />
    {/* Subtle bottom-right sticker shadow */}
    <path
      d="M52 14L18 66H44L31 114L72 56H48L52 14Z"
      fill="#141414"
      transform="translate(2.5,3)"
      opacity="0.22"
    />
    {/* Main cyan bolt with crisp black outline */}
    <path
      d="M52 14L18 66H44L31 114L72 56H48L52 14Z"
      fill="#19C4EB"
      stroke="#141414"
      strokeWidth="4.2"
      strokeLinejoin="round"
    />
    {/* Inner crisp white shine */}
    <path
      d="M47 28L29 58H43"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Tiny white sparkle beside upper-right of bolt */}
    <path
      d="M78 22C78.4 26.8 81 29.4 85.8 29.8C81 30.2 78.4 32.8 78 37.6C77.6 32.8 75 30.2 70.2 29.8C75 29.4 77.6 26.8 78 22Z"
      fill="#FFFFFF"
      stroke="#141414"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const ContactBubbleIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 26" className={className} fill="none" aria-hidden="true">
    <path
      d="M4 5.5C4 4.12 5.12 3 6.5 3H21.5C22.88 3 24 4.12 24 5.5V16.5C24 17.88 22.88 19 21.5 19H11L6 23V19H6.5C5.12 19 4 17.88 4 16.5V5.5Z"
      stroke="#141414"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 8.5H19.5M8.5 12H19.5M8.5 15.2H15"
      stroke="#141414"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const StarburstBadge = ({ className = 'relative' }) => {
  const outerPoints = Array.from({ length: 32 }, (_, i) => {
    const angle = (i * Math.PI) / 16 - Math.PI / 2;
    const r = i % 2 === 0 ? 64 : 50;
    const x = 80 + r * Math.cos(angle);
    const y = 94 + r * Math.sin(angle);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className={className}>
      <svg viewBox="0 0 182 182" aria-hidden="true">
        {/* White die-cut sticker backing for badge + top-right sparkles */}
        <polygon
          points={outerPoints}
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        <path
          d="M142 12C143 24 148 29 160 30C148 31 143 36 142 48C141 36 136 31 124 30C136 29 141 24 142 12Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinejoin="round"
        />
        <path
          d="M161 39C161.6 46 164.6 49 171.6 49.6C164.6 50.2 161.6 53.2 161 60.2C160.4 53.2 157.4 50.2 150.4 49.6C157.4 49 160.4 46 161 39Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Subtle yellow starburst polygon with crisp black outline */}
        <polygon
          points={outerPoints}
          fill="#FFE055"
          stroke="#141414"
          strokeWidth="3.6"
          strokeLinejoin="round"
        />
        {/* Top-right white sparkles with black outline */}
        <path
          d="M142 12C143 24 148 29 160 30C148 31 143 36 142 48C141 36 136 31 124 30C136 29 141 24 142 12Z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M161 39C161.6 46 164.6 49 171.6 49.6C164.6 50.2 161.6 53.2 161 60.2C160.4 53.2 157.4 50.2 150.4 49.6C157.4 49 160.4 46 161 39Z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Small bottom-right white sparkle */}
        <path
          d="M150 132C150.4 136.8 152.6 139 157.4 139.4C152.6 139.8 150.4 142 150 146.8C149.6 142 147.4 139.8 142.6 139.4C147.4 139 149.6 136.8 150 132Z"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Tiny inner drawn sparkles around LET'S TALK */}
       
      
       
        <path
          d="M116 105C116.4 111 118.8 113.4 124.8 113.8C118.8 114.2 116.4 116.6 116 122.6C115.6 116.6 113.2 114.2 107.2 113.8C113.2 113.4 115.6 111 116 105Z"
          fill="none"
          stroke="#141414"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Crisp centered LET'S TALK text */}
        <text
          x="80"
          y="87"
          textAnchor="middle"
          fill="#141414"
          className="font-condensed"
          fontSize="30"
          letterSpacing="0.5"
        >
          LET&apos;S
        </text>
        <text
          x="80"
          y="119"
          textAnchor="middle"
          fill="#141414"
          className="font-condensed"
          fontSize="30"
          letterSpacing="0.5"
        >
          TALK
        </text>
      </svg>
    </div>
  );
};

/* ─── Client Project Image Preview ─── */
const ProjectImagePreview = ({ src, alt }) => (
  <div className="relative flex-1 min-h-[160px] bg-white overflow-hidden">
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, 33vw"
      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
    />
  </div>
);

const PROJECTS = {
  tableos: {
    title: 'Restaurant Management System',
    tag: 'Restaurant Management',
    src: '/clients/tableos.jpg',
    alt: 'TableOS Restaurant Management System dashboard',
    desc: 'Real-time command center tracking live revenue, incoming orders, interactive floor heat-map, inventory alerts, and AI operations insights.',
  },
  studioPortal: {
    title: 'Studio Portal',
    tag: 'Architect Portal',
    src: '/clients/studio-portal.jpg',
    alt: 'Studio Portal Architect dashboard',
    desc: 'Design admin portal for architecture teams with portfolio health tracking, material palettes, stage flows, and live activity feeds.',
  },
  societySystem: {
    title: 'Society Management System',
    tag: 'CHS Portal',
    src: '/clients/parthbhoomi.jpg',
    alt: 'Society Management System CHS Maintenance dashboard',
    desc: 'Annual maintenance payment matrix and billing register for housing societies with unit-level tracking and instant print reports.',
  },
  adhyatmaTravels: {
    title: 'Adhyatma Travels',
    tag: 'Travel Platform',
    src: '/clients/adhyatma-travels.jpg',
    alt: 'Adhyatma Travels website',
    desc: 'Curated spiritual and adventure travel discovery platform with category filters, trek cards, and journey planning flows.',
  },
};

const ProjectCard = ({ project, onOpen, tall = false, className = '' }) => (
  <button
    type="button"
    onClick={() => onOpen(project)}
    aria-label={`Preview ${project.title}`}
    className={`brut-card group overflow-hidden flex flex-col w-full text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-brut-cyan ${tall ? 'h-full' : ''} ${className}`}
  >
    <div className="flex items-center justify-between gap-2 px-3 py-2 border-b-[2.5px] border-ink bg-white flex-shrink-0 w-full">
      <span className="text-[9px] font-extrabold uppercase tracking-wide text-primary-teal truncate">
        Selected work — no fluff, just numbers
      </span>
      <span className="bg-brut-cyan-bright text-ink border-2 border-ink rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase whitespace-nowrap">
        {project.tag}
      </span>
    </div>
    <ProjectImagePreview src={project.src} alt={project.alt} />
    <div className="flex items-center justify-between px-4 py-2.5 border-t-[2.5px] border-ink bg-white flex-shrink-0 w-full gap-2">
      <h3 className="font-brut font-extrabold uppercase text-base md:text-lg text-ink tracking-tight truncate">
        {project.title}
      </h3>
      <span className="w-8 h-8 rounded-full border-2 border-ink bg-[#FBF3E4] shadow-[2px_2px_0_#141414] flex items-center justify-center text-base font-bold flex-shrink-0 transition-colors group-hover:bg-brut-cyan">
        ↗
      </span>
    </div>
  </button>
);

/* ─── Helpers ─────────────────────────────────────────── */
const Mascot = ({ pose, className = '', imgClassName = '', priority = false }) => (
  <div className={`relative ${className}`}>
    <Image
      src={MASCOT[pose]}
      alt="Ad Meliora robot mascot"
      fill
      sizes="(max-width: 768px) 80vw, 40vw"
      priority={priority}
      className={`object-contain sticker ${imgClassName}`}
    />
  </div>
);

const SocialIconLink = ({ type, href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-8 h-8 rounded-full border-2 border-ink bg-white shadow-[1.5px_1.5px_0_#141414] flex items-center justify-center text-ink hover:bg-brut-cyan transition-colors flex-shrink-0 no-underline"
  >
    <SocialSvg type={type} />
  </a>
);

export default function Page() {
  const [activeModal, setActiveModal] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onOpenModal = (e) => {
      if (e?.detail === 'start-project' || e?.detail === 'book-call') {
        setSelectedProject(null);
        setActiveModal(e.detail);
      }
    };
    window.addEventListener('admeliora:modal', onOpenModal);
    return () => window.removeEventListener('admeliora:modal', onOpenModal);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <main className="brut-page overflow-x-hidden relative">
      {/* Animated drifting graph-paper grid background */}
      <div className="brut-grid-bg" aria-hidden="true" />

      <Chatbot />
      <ActionModals activeModal={activeModal} onClose={() => setActiveModal(null)} />

      <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10">
        {/* ── Hero ── */}
        <section className="relative pt-28 md:pt-30 pb-14 md:pb-16 grid md:grid-cols-2 gap-8 items-center min-h-[600px]">
          <Sparkle className="w-5 h-5 absolute top-24 left-[44%] z-10 pointer-events-none" fill="#FFFFFF" />
          <Sparkle className="w-4 h-4 absolute top-40 right-6 z-10 pointer-events-none" fill="#19C4EB" />
          <Sparkle className="w-6 h-6 absolute bottom-16 left-[42%] z-10 pointer-events-none" fill="#FFE055" />
          <Sparkle className="w-4 h-4 absolute top-28 left-6 z-10 pointer-events-none" fill="#FFE055" />
          <Sparkle className="w-6 h-6 absolute bottom-24 right-10 z-10 pointer-events-none" fill="#FFFFFF" />
          <Sparkle className="w-3.5 h-3.5 absolute top-[54%] left-[48%] z-10 pointer-events-none" fill="#19C4EB" />

          <div className="relative z-10 lg:w-[112%]">
            <h1 className="font-display text-white hero-title-shadow text-5xl sm:text-6xl md:text-[58px] lg:text-[72px] xl:text-[88px] 2xl:text-[100px] leading-[1.05] tracking-tight">
              Uncover Hidden
              <span className="block my-2">
                <span className="inline-block bg-[#1B2226] text-brut-cyan-bright [text-shadow:none] italic px-5 py-1 rounded-xl shadow-[4px_4px_0_rgba(20,20,20,0.35)]">
                  Inefficiencies
                </span>
              </span>
              And Maximize
              <br />
              Productivity
            </h1>

            <p className="mt-6 max-w-xl lg:max-w-2xl font-body text-sm md:text-base lg:text-[17px] xl:text-[19px] font-semibold leading-relaxed text-ink">
              Get clarity on your AI potential. We bridge the gap between complex data and actionable automation with zero disruption to your stack.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setActiveModal('start-project')}
                className="brut-btn-rect bg-brut-cyan-bright text-ink text-xs md:text-sm lg:text-[15px] px-6 py-3"
              >
                start a project
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('book-call')}
                className="brut-btn-rect bg-white text-ink text-xs md:text-sm lg:text-[15px] px-6 py-3"
              >
                book a call
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="brut-bob"
          >
            <Mascot pose="wave" priority className="w-full h-[350px] md:h-[520px] xl:h-[580px]" />
          </motion.div>
        </section>
      </div>

      {/* ── Marquee Ticker Strip ── */}
      <div className="relative z-10 -mx-6 my-6 -rotate-[1.5deg] bg-[#111518] border-y-[3px] border-ink overflow-hidden py-5 md:py-6 shadow-[0_5px_0_rgba(20,20,20,0.22)]">
        <div className="brut-marquee flex w-max gap-12 md:gap-14 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
            <span
              key={i}
              className="font-brut text-sm md:text-base lg:text-lg font-bold uppercase tracking-wider text-white flex items-center gap-4"
            >
              <span className="text-brut-cyan-bright text-lg md:text-xl leading-none">✦</span>
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10">
        {/* ── What We Do (RIGHT OPTION: icon cards + Pick Your Superpower) ── */}
        <section id="what-we-do" className="pt-20 pb-16 scroll-mt-24 relative">
          <Sparkle className="w-6 h-6 absolute top-14 right-2" fill="#FFE055" />
          <Sparkle className="w-4 h-4 absolute top-24 right-12" fill="#FFFFFF" />
          <Sparkle className="w-5 h-5 absolute bottom-10 right-4" fill="#19C4EB" />

          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-none">
              What we do
            </h2>
          </FadeUp>

          <div className="mt-10 grid md:grid-cols-[minmax(300px,36%)_1fr] lg:grid-cols-[minmax(420px,35%)_1fr] xl:grid-cols-[500px_1fr] gap-6 items-center">
            {/* Left laptop mascot anchored flush to the left viewport edge */}
            <div className="relative flex items-end justify-start -ml-5 md:ml-[calc(-2rem-max(0px,(100vw-1680px)/2))] lg:ml-[calc(-2.5rem-max(0px,(100vw-1680px)/2))]">
              <Sparkle className="w-5 h-5 absolute top-10 left-8 z-10" fill="#FFE46B" />
              <Sparkle className="w-4 h-4 absolute top-16 left-16 z-10" fill="#FFFFFF" />
              <Sparkle className="w-7 h-7 absolute bottom-20 right-6 z-10" fill="#FFE055" />
              <Mascot
                pose="laptop"
                className="w-full h-[380px] sm:h-[440px] md:h-[480px] lg:h-[540px]"
                imgClassName="object-left-bottom origin-bottom-left scale-[1.05] md:scale-[1.12] lg:scale-[1.16]"
              />
            </div>

            {/* Right icon cards stretched into the middle gap */}
            <div className="flex flex-col gap-5 min-w-0">
              {SERVICES.map((s, i) => (
                <FadeUp key={s.title} delay={i * 0.1}>
                  <div className="brut-card p-5 md:px-6 md:py-5">
                    <div className="flex items-center gap-3.5">
                      <ServiceIcon type={s.icon} />
                      <h3 className="font-brut font-extrabold uppercase text-base md:text-lg text-ink tracking-tight">
                        {s.title}
                      </h3>
                    </div>
                    <ul className="mt-3 space-y-2 ml-4 sm:ml-[54px] pl-2 list-disc font-body text-xs md:text-[13.5px] lg:text-sm text-ink/85">
                      {s.items.map((item) => (
                        <li key={item.name} className="leading-snug">
                          <span className="font-bold text-ink">{item.name}</span>
                          <span className="text-ink/50"> — </span>
                          <span>{item.desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── What We Did For Clients (Asymmetric Showcase) ── */}
        <section id="work" className="py-16 scroll-mt-24 relative">
          <Sparkle className="w-5 h-5 absolute top-14 right-36 pointer-events-none" fill="#FFFFFF" />
          <Sparkle className="w-4 h-4 absolute top-20 right-28 pointer-events-none" fill="#FFE055" />
          <Sparkle className="w-4 h-4 absolute bottom-8 left-4 pointer-events-none" fill="#19C4EB" />
          <Sparkle className="w-6 h-6 absolute bottom-6 right-1/3 pointer-events-none" fill="#FFFFFF" />
          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-none">
              what we do for clients
            </h2>
          </FadeUp>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch md:h-[520px] lg:h-[560px]">
            {/* Left tall card */}
            <FadeUp delay={0.05} className="h-[340px] md:h-full">
              <ProjectCard project={PROJECTS.tableos} onOpen={setSelectedProject} tall />
            </FadeUp>

            {/* Middle stacked pair */}
            <div className="flex flex-col gap-6 h-full min-h-0">
              <FadeUp delay={0.1} className="flex-1 flex flex-col min-h-[260px] md:min-h-0">
                <ProjectCard project={PROJECTS.studioPortal} onOpen={setSelectedProject} tall />
              </FadeUp>
              <FadeUp delay={0.15} className="flex-1 flex flex-col min-h-[260px] md:min-h-0">
                <ProjectCard project={PROJECTS.societySystem} onOpen={setSelectedProject} tall />
              </FadeUp>
            </div>

            {/* Right tall card */}
            <FadeUp delay={0.2} className="h-[340px] md:h-full">
              <ProjectCard project={PROJECTS.adhyatmaTravels} onOpen={setSelectedProject} tall />
            </FadeUp>
          </div>
        </section>

        {/* ── How We Do ── */}
        <section id="process" className="py-16 scroll-mt-24">
          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-ink leading-none">
              How we do
            </h2>
          </FadeUp>

          <div className="mt-14 relative grid md:grid-cols-3 gap-10 md:gap-9 items-stretch">
            {/* Curly hand-drawn arrows connecting steps on desktop */}
            <CurlyArrow className="w-12 h-10 absolute top-[38%] left-[31.2%] z-20" />
            <CurlyArrow className="w-12 h-10 absolute top-[52%] left-[65%] z-20" />

            {STEPS.map((s, i) => (
              <FadeUp key={s.n} delay={i * 0.1} className="relative h-full">
                <ThoughtBubble text={s.bubble} />

                <div className="brut-card p-6 md:p-8 pt-7 h-full flex flex-col relative overflow-visible">
                  <div className="flex items-center gap-3 pr-14">
                    <span className="w-9 h-9 rounded-full bg-brut-cyan-bright border-2 border-ink flex items-center justify-center font-brut font-extrabold text-sm text-ink flex-shrink-0">
                      {s.n}
                    </span>
                    <h3 className="font-brut font-extrabold uppercase text-lg text-ink">
                      {s.title}
                    </h3>
                  </div>

                  <p className="mt-6 font-brut font-medium text-base md:text-lg lg:text-[20px] leading-relaxed text-ink/85">
                    {s.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* ── Minds behind the mission (RIGHT OPTION: tilted cards + loops + peeking mascot) ── */}
        <section id="dms" className="py-16 scroll-mt-24">
          <FadeUp>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-ink leading-none">
              Minds behind the mission
            </h2>
          </FadeUp>

          <div className="mt-10 relative">
            {/* Dashed curly connector lines weaving behind cards (desktop) */}
            <svg
              viewBox="0 0 900 220"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none select-none z-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M120 110 C220 20, 360 190, 455 110 C550 30, 680 180, 790 95"
                stroke="#141414"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.55"
              />
              <path
                d="M250 185 C330 220, 410 155, 450 110 C490 65, 590 10, 680 40"
                stroke="#141414"
                strokeWidth="1.8"
                strokeDasharray="5 6"
                opacity="0.45"
              />
            </svg>

            {/* Dashed curly connector lines weaving behind stacked cards (mobile) */}
            <svg
              viewBox="0 0 320 420"
              preserveAspectRatio="none"
              className="md:hidden absolute inset-0 w-full h-full pointer-events-none select-none z-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M40 20 C260 80, 40 170, 260 220 C300 290, 30 340, 240 400"
                stroke="#141414"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.45"
              />
            </svg>

            {/* Decorative sparkles */}
            <Sparkle className="w-5 h-5 absolute -top-6 right-16" fill="#FFFFFF" />
            <Sparkle className="w-4 h-4 absolute -top-10 right-6" fill="#19C4EB" />
            <Sparkle className="w-4 h-4 absolute -bottom-5 left-2" fill="#19C4EB" />
            <Sparkle className="w-5 h-5 absolute -bottom-6 right-1/4" fill="#FFE055" />
            <Sparkle className="w-5 h-5 hidden md:block absolute -top-8 left-1/3" fill="#FFE055" />

            {/* Peeking mascot */}
            <div className="absolute right-1 -top-12 w-20 h-20 rotate-[-18deg] md:left-1/2 md:right-auto md:-translate-x-1/3 md:top-1/2 md:-translate-y-1/3 md:w-32 md:h-32 md:rotate-[-30deg] z-10 pointer-events-none">
              <Mascot pose="wave" className="w-full h-full" />
            </div>

            <div className="relative z-10 grid md:grid-cols-2 gap-6 md:gap-x-12 md:gap-y-7">
              {TEAM.map((t, i) => (
                <FadeUp key={t.name} delay={i * 0.08} className="min-w-0">
                  <div className={`brut-card-tilt p-3.5 sm:p-4 md:px-5 md:py-4 flex items-center gap-3 sm:gap-3.5 min-w-0 ${t.tilt}`}>
                    <span className="bg-brut-cyan-bright w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-ink shadow-[2px_2px_0_#141414] flex items-center justify-center font-brut font-extrabold text-xs sm:text-sm text-ink flex-shrink-0">
                      {t.initials}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-brut font-extrabold uppercase text-sm sm:text-base leading-tight text-ink">
                        {t.name}
                      </h3>
                      <p className="text-[11px] font-semibold text-ink/75 leading-snug sm:truncate">
                        {t.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                      <SocialIconLink
                        type="instagram"
                        href={t.instagram}
                        label={`${t.name} Instagram`}
                      />
                      <SocialIconLink
                        type="linkedin"
                        href={t.linkedin}
                        label={`${t.name} LinkedIn`}
                      />
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── Bottom CTA (matched exactly to reference banner) ── */}
        <section id="contact" className="cta-banner scroll-mt-24">
          <div className="cta-grid">
            {/* Left thinking robot with exact cyan sparkles, cheek dots, and die-cut lightning bolt */}
            <div className="cta-mascot-col">
              <div className="cta-mascot-shadow" aria-hidden="true" />
              <Sparkle className="cta-spark-head" fill="#19C4EB" />
              <Sparkle className="cta-spark-elbow" fill="#19C4EB" />
              <svg
                viewBox="0 0 36 38"
                className="cta-dots"
                aria-hidden="true"
              >
                <circle cx="11" cy="7" r="2.2" fill="#141414" />
                <circle cx="24" cy="12" r="1.9" fill="#141414" />
                <circle cx="14" cy="20" r="1.6" fill="#141414" />
                <circle cx="27" cy="24" r="2.1" fill="#141414" />
                <circle cx="10" cy="31" r="1.5" fill="#141414" />
                <circle cx="21" cy="33" r="1.3" fill="#141414" />
              </svg>
              <LightningBolt className="cta-bolt" />
              <Mascot
                pose="think"
                className="cta-mascot-wrap"
                imgClassName="cta-mascot-img"
              />
            </div>

            {/* Right tilted brutalist white CTA card */}
            <div className="cta-card-col">
              <Sparkle className="cta-card-spark-sm" fill="#FFFFFF" />
              <Sparkle className="cta-card-spark-lg" fill="#FFFFFF" />

              <div className="cta-card">
                <StarburstBadge className="cta-starburst" />

                <h2 className="cta-headline">
                  GOT A PROBLEM?
                  <br />
                  LET&apos;S BUILD IT.
                </h2>

                <p className="cta-body">
                  We bridge the gap between complex data
                  <br className="hidden sm:inline" />{' '}
                  and actionable automation.
                  <br className="hidden sm:inline" />{' '}
                  At Ad Meliora, we engineer custom AI
                </p>

                <div className="cta-btn-anchor">
                  <div className="cta-btn-wrap">
                    <span aria-hidden="true" className="cta-btn-shadow" />
                    <button
                      type="button"
                      onClick={() => setActiveModal('contact')}
                      className="cta-btn"
                    >
                      <ContactBubbleIcon className="cta-btn-icon" />
                      CONTACT US
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />

      {/* ── Project Preview Modal ── */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="brut-card w-full max-w-4xl overflow-hidden bg-white max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b-[2.5px] border-ink bg-white flex-shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="bg-brut-cyan-bright text-ink border-2 border-ink rounded px-2 py-0.5 text-[10px] font-brut font-extrabold uppercase whitespace-nowrap">
                  {selectedProject.tag}
                </span>
                <h3 className="font-brut font-extrabold uppercase text-lg md:text-xl text-ink truncate">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="w-9 h-9 rounded-full border-2 border-ink bg-white flex items-center justify-center text-ink hover:bg-brut-cyan transition-colors flex-shrink-0"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <div className="relative w-full aspect-[16/10] bg-stone-100 overflow-hidden flex-shrink min-h-0">
              <Image
                src={selectedProject.src}
                alt={selectedProject.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 896px"
                className="object-contain"
              />
            </div>

            <div className="px-5 py-4 border-t-[2.5px] border-ink bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 flex-shrink-0">
              <p className="font-body text-xs sm:text-sm font-semibold text-ink/85 max-w-xl">
                {selectedProject.desc}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  setActiveModal('start-project');
                }}
                className="brut-btn-rect bg-brut-cyan-bright text-ink text-xs uppercase px-5 py-3 whitespace-nowrap flex-shrink-0"
              >
                Build Something Like This
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
