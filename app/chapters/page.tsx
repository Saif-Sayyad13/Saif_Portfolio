'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { profile, type LeadershipChapter } from '@/data/profile';

// The 4 "Beyond the Code" chapters — the personal journey, kept off the resumes.
const CHAPTERS: LeadershipChapter[] = profile.leadership.filter(
  (l) => l.role !== 'Class Monitor'
);

const CHAPTER_FRAMES: Record<string, { caption: string; credit: string }> = {
  'Class Representative (CR)': {
    caption: 'GHRCEM — class representative, all four years of B.Tech AI',
    credit: 'Campus leadership',
  },
  "President — Fresher's Party": {
    caption: "Fresher's Party president · 13+ campus events · PR Head, AI Coding Club · Finance & Sponsorship Head, E-Cell",
    credit: 'Student government',
  },
  'NSS Captain': {
    caption: 'National Service Scheme — rural outreach, village children, blood donation camps, meals cooked by hand',
    credit: 'Ground-level service',
  },
  Competitor: {
    caption: 'Mood Indigo 2025, IIT Bombay — ranked #12 across Asia',
    credit: 'National stage',
  },
};

export default function ChaptersPage() {
  const router = useRouter();
  const drawerRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const chapter = (role: string): LeadershipChapter | undefined =>
    CHAPTERS.find((l) => l.role === role);

  const closeDrawer = () => setOpenId(null);
  const ch = chapter(openId ?? '');
  const bullets = ch?.bullets ?? [];

  // Focus trap for the chapter drawer.
  useEffect(() => {
    if (!openId) return;
    const prev = document.activeElement;
    const firstFocusable = drawerRef.current?.querySelector<HTMLElement>(
      '[autofocus], button, [href], input, [tabindex]:not([tabindex="-1"])'
    );
    firstFocusable?.focus?.();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      (prev as HTMLElement)?.focus?.();
    };
  }, [openId, closeDrawer]);

  const backToPortfolio = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-base text-92 selection:bg-[#7C8CFF] selection:text-white">
      {/* Skip link */}
      <a href="#chapters-content" className="skip-link">
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#060608]/80 backdrop-blur-xl backdrop-blur-borders supports-[backdrop-filter]:bg-[#060608]/70"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={backToPortfolio}
            className="flex items-center gap-2 rounded border border-white/[0.12] bg-[#0D0D11] px-4 py-2 text-[11px] font-mono font-bold text-zinc-200 hover:bg-white/5 hover:text-92 transition"
            aria-label="Back to portfolio"
          >
            <ChevronRight size={14} className="-rotate-90 mr-1" /> Back to portfolio
          </button>
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-[#A1A1AA] uppercase tracking-[0.14em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
            Beyond the Code
          </div>
        </div>
      </header>

      <main id="chapters-content" className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="text-center mb-16">
          <span className="inline-block mb-6 rounded border border-white/[0.12] bg-[#0D0D11]/60 px-4 py-1.5 text-[10px] font-mono font-bold text-[#A1A1AA] uppercase tracking-[0.14em]">
            The person behind the engineer
          </span>
          <h1 className="font-display font-800 tracking-tight leading-[1.05] text-92 mb-6">
            <span className="block text-[clamp(2.5rem,7vw,5rem)] leading-[1.02]">Beyond the Code</span>
          </h1>
          <p className="text-[#A1A1AA] text-lg lg:text-xl max-w-[50ch] mx-auto leading-relaxed">
            Leadership, service, and the human side of engineering — the chapters that shaped
            me before I ever wrote production code. Kept off the resumes; lived here.
          </p>
        </div>

        {/* Cinematic vertical timeline with chapter numbers 01–04. */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline connector line */}
          <div className="absolute left-[52px] top-24 bottom-10 w-[1px] bg-white/[0.10]" />

          {CHAPTERS.map((lead, i) => {
            const chapterNum = String(i + 1).padStart(2, '0');
            const frame = CHAPTER_FRAMES[lead.role];
            return (
              <motion.div
                key={lead.role}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative mb-24 px-6"
              >
                {/* Chapter number badge */}
                <div className="absolute left-[36px] top-4 z-10">
                  <div className="rounded border border-white/[0.20] bg-[#0D0D11] px-3 py-1 text-[11px] font-mono font-bold text-[#22D3EE] uppercase tracking-wider shadow-xl">
                    {chapterNum}
                  </div>
                </div>

                <div
                  className="rounded border border-white/[0.15] bg-[#0D0D11] p-8 shadow-lg cursor-pointer select-none group"
                  onClick={() => setOpenId(lead.role)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setOpenId(lead.role);
                    }
                  }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <h2 className="text-2xl font-display font-700 text-92">
                      {lead.role}
                    </h2>
                    <span className="ml-auto rounded border border-white/[0.12] bg-[#050507] px-3 py-1 text-[10px] font-mono font-bold text-[#A1A1AA]">
                      {lead.period}
                    </span>
                  </div>

                  {/* Curated gallery frame */}
                  <div className="relative h-64 rounded-xl border border-dashed border-white/[0.15] bg-[#0A0A0B]/40 mb-6 flex flex-col items-center justify-center group-hover:border-[#22D3EE]/60 transition">
                    <span className="text-[11px] font-mono font-bold text-[#A1A1AA] uppercase tracking-[0.14em]">
                      {frame?.caption ?? 'Chapter photo'}
                    </span>
                    <span className="mt-1 text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                      {frame?.credit}
                    </span>
                  </div>

                  <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                    {lead.detail}
                  </p>

                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#22D3EE]">
                    Read chapter <ChevronRight size={14} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-24 mb-10">
          <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-[0.14em]">
            Click any chapter to read the full story
          </p>
        </div>
      </main>

      {/* Chapter detail drawer — editorial magazine spread. */}
      {openId && (
        <>
          <div
            className="fixed inset-0 z-50 bg-[#050507]/95 backdrop-blur-sm"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#0D0D11] border border-white/[0.15] shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={ch?.role ?? 'Chapter'}
          >
            <div className="sticky top-0 z-20 p-6 flex items-center justify-between border-b border-white/[0.15] bg-[#0D0D11]/90 backdrop-blur-md">
              <div>
                <p className="text-[10px] font-mono font-bold text-[#A1A1AA] uppercase tracking-[0.14em] mb-1">
                  Chapter {ch ? String(CHAPTERS.findIndex((c) => c.role === ch.role) + 1).padStart(2, '0') : ''}
                </p>
                <h2 className="text-xl font-display font-700 text-92 leading-tight">
                  {ch?.role ?? openId}
                </h2>
              </div>
              <button
                onClick={closeDrawer}
                className="rounded p-1.5 text-[#A1A1AA] hover:text-92 hover:bg-white/5 transition"
                aria-label="Close chapter"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 pt-2 pb-12 space-y-6">
              <div className="relative h-56 rounded-xl border border-white/[0.15] bg-[#0A0A0B]/40 mb-2 flex flex-col items-center justify-center">
                <span className="text-[11px] font-mono font-bold text-[#A1A1AA] uppercase tracking-[0.14em]">
                  {CHAPTER_FRAMES[openId ?? '']?.caption ?? 'Chapter photo'}
                </span>
              </div>
              <p className="text-xs font-mono font-bold text-[#A1A1AA] uppercase tracking-[0.14em] mb-1">
                {ch?.org ?? ''}
              </p>
              <p className="text-[10px] font-mono text-[#A1A1AA] mb-4">{ch?.period ?? ''}</p>
              <p className="text-zinc-300 text-lg leading-relaxed">{ch?.detail ?? ''}</p>
              {bullets.length > 0 && (
                <div className="mt-4 space-y-2">
                  {bullets.map((b) => (
                    <p key={b} className="flex gap-2 text-zinc-300 text-sm leading-relaxed">
                      <span className="flex-shrink-0 mt-1 w-1 h-1 rounded-full bg-[#22D3EE]" />
                      {b}
                    </p>
                  ))}
                </div>
              )}
            </div>
            <div className="border-t border-white/[0.15] p-6">
              <button
                onClick={closeDrawer}
                className="w-full btn-secondary"
              >
                Close chapter
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
