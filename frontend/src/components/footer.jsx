'use client';
import React from 'react';
import { FOOTER_SOCIALS } from '../lib/contact';

export default function Footer() {
  return (
    <footer
      id="success"
      className="relative z-10 font-brut bg-[#111827] text-white border-t-[3px] border-ink"
    >
      <div className="max-w-[1680px] mx-auto px-5 md:px-8 lg:px-10 py-10 flex flex-col md:flex-row gap-6 md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl text-white">
            Ad meliora
          </p>
          <p className="text-xs font-medium text-white/70 mt-1.5">
            Expressive AI solutions, sticker-crafted for visionary disruptors.
          </p>
        </div>

        <div className="flex flex-col md:items-end gap-3">
          <div className="flex flex-wrap gap-2.5">
            {FOOTER_SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full border-2 border-ink bg-white text-[11px] font-bold text-ink no-underline shadow-[2px_2px_0_#19C4EB] hover:bg-brut-cyan-bright hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#19C4EB] transition-all"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p className="text-[11px] font-medium text-white/55">
            © {new Date().getFullYear()} Ad Meliora. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
