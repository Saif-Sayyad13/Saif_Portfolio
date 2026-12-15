'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Image, X, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { profile, type LeadershipChapter } from '@/data/profile';

// The 4 "Beyond the Code" chapters (Class Monitor removed — journey starts at college).
const CHAPTERS: LeadershipChapter[] = profile.leadership.filter(
  (l) => l.role !== 'Class Monitor'
);

const CHAPTER_FRAMES: Record<string, string> = {
  'Class Representative (CR)': 'GHRCEM — class representative, all 4 years of B.Tech',
  "President — Fresher's Party": 'Fresher’s Party president · 13+ campus events · PR Head, AI Coding Club · Finance Head, E-Cell',
  'NSS Captain': 'National Service Scheme — rural outreach, village children, blood donation camps',
  Competitor: 'Mood Indigo 2025, IIT Bombay — ranked #12 across Asia',
};

export default function ChaptersPage() {
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const chapter = (role: string): LeadershipChapter | undefined =>
    CHAPTERS.find((l) => l.role === role);

  const closeDrawer = () => setOpenId(null);
  const ch = chapter(openId ?? '');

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
    <div className="min-h-screen bg-[#09090B] text-zinc-100 selection:bg-[#7C8CFF] selection:text-white">
      {/* Skip link */}
      <a
        href="#chapters-content"
        className="skip-link"
      >
        Skip to content
      </a>

      <header
        className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={backToPortfolio}
            className="flex items-center gap-2 rounded border border-white/10 bg-[#111114] px-4 py-2 text-[11px] font-mono font-bold text-zinc-300 hover:bg-white/10 hover:text-zinc-100 transition"
            aria-label="Back to portfolio"
          >
            <ChevronRight size={14} className="-rotate-90 mr-1" /> Back to portfolio
          </button>
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
            Beyond the Code
          </div>
        </div>
      </header>

      <main id="chapters-content" className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="text-center mb-16">
          <span className="inline-block mb-4 rounded border border-white/10 bg-[#111114] px-4 py-1.5 text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
            The person behind the engineer
          </span>
          <h1 className="text-4xl lg:text-6xl font-display font-800 tracking-tight leading-[1.05] text-zinc-100 mb-6">
            Beyond the Code
          </h1>
          <p className="text-lg text-zinc-300 max-w-[50ch] mx-auto leading-relaxed">
            Leadership, service, and the human side of engineering — the chapters that
            shaped me before I ever wrote production code.
          </p>
        </div>

        {/* Cinematic vertical timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline connector line */}
          <div className="absolute left-[48px] top-20 bottom-10 w-px bg-white/10" />

          {CHAPTERS.map((lead, i) => {
            return (
              <motion.div
                key={lead.role}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative mb-24 px-6"
              >
                {/* Timeline dot */}
                <div className="absolute left-[44px] top-8 z-10">
                  <div className="w-9 h-9 rounded-full border-2 border-white/20 bg-[#111114] flex items-center justify-center">
                    <span className="text-[10px] font-mono font-bold text-zinc-100">
                      {i + 1}
                    </span>
                  </div>
                </div>

                <div
                  className="rounded border border-white/15 bg-[#111114] p-8 shadow-2xl cursor-pointer select-none group"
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
                    <h2 className="text-2xl font-display font-700 text-zinc-100">
                      {lead.role}
                    </h2>
                    <span className="ml-auto rounded border border-white/10 bg-[#050507] px-3 py-1 text-[10px] font-mono font-bold text-zinc-300">
                      {lead.period}
                    </span>
                  </div>

                  {/* Large photo gallery frame */}
                  <div className="relative h-64 rounded-xl border border-dashed border-white/15 bg-[#0a0a0a]/50 mb-6 flex flex-col items-center justify-center group-hover:border-[#22D3EE]/60 transition">
                    <Image size={30} className="mb-3 text-zinc-500 group-hover:text-[#22D3EE] transition" />
                    <span className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                      Chapter photo — {CHAPTER_FRAMES[lead.role] ?? 'Add your photo'}
                    </span>
                  </div>

                  <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                    {lead.detail}
                  </p>

                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#22D3EE]">
                    Open chapter <ChevronRight size={14} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-20 mb-10">
          <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            Click any chapter to read the full story
          </p>
        </div>
      </main>

      {/* Chapter detail drawer */}
      {openId && (
        <>
          <div
            className="fixed inset-0 z-50 bg-[#050507]/90 backdrop-blur-sm"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#111114] border border-white/15 shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={ch?.role ?? 'Chapter'}
          >
            <div className="sticky top-0 z-20 p-6 flex items-center justify-between border-b border-white/15 bg-[#111114]/95 backdrop-blur-md">
              <h2 className="text-xl font-display font-700 text-zinc-100">
                {ch?.role ?? openId}
              </h2>
              <button
                onClick={closeDrawer}
                className="rounded p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition"
                aria-label="Close chapter"
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 pt-16 pb-12 space-y-6">
              <div className="relative h-56 rounded-xl border border-white/15 bg-[#0a0a0a]/50 mb-2 flex flex-col items-center justify-center">
                <Image size={36} className="mb-3 text-zinc-500" />
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                  {CHAPTER_FRAMES[openId ?? ''] ?? 'Chapter photo'}
                </span>
              </div>
              <p className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-1">
                {ch?.org ?? ''}
              </p>
              <p className="text-[10px] font-mono text-zinc-400 mb-4">
                {ch?.period ?? ''}
              </p>
              <p className="text-zinc-300 text-lg leading-relaxed">
                {ch?.detail ?? ''}
              </p>
            </div>
            <div className="border-t border-white/15 p-6">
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
