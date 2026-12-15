'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Image, X, ChevronRight } from 'lucide-react';
import { profile, type LeadershipChapter } from '@/data/profile';

const CHAPTER_IMAGES: Record<string, string> = {
  'Class Monitor': 'School years — class monitor, grades 1 to 10',
  'Class Representative (CR)': 'GHRCEM — class representative, all four years of B.Tech',
  "President — Fresher's Party": 'Campus events — Fresher\'s Party president and 13+ events',
  'NSS Captain': 'National Service Scheme — rural outreach, blood donation, camp crews',
  Competitor: 'Mood Indigo 2025, IIT Bombay — ranked #12 across Asia',
};

export function LifeChapters() {
  const [openId, setOpenId] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const chapter = (role: string): LeadershipChapter | undefined =>
    profile.leadership.find((l) => l.role === role);

  const openChapter = (role: string) => {
    setOpenId(role);
  };

  const closeDrawer = () => setOpenId(null);

  // Focus trap: move focus into the drawer on open, restore on close.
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

  const scrollToChapters = () => {
    document.getElementById('life-chapters')?.scrollIntoView({ behavior: 'smooth' });
    setOpenId(null);
  };

  const ch = chapter(openId ?? '');
  const chapterBullets = ch?.bullets ?? [];

  return (
    <>
      <section
        id="life-chapters"
        className="border-t border-white/5 py-20 lg:py-24"
        aria-labelledby="life-chapters-heading"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono text-64 uppercase tracking-widest">
                beyond the code
              </p>
              <h2 className="mt-1 text-3xl font-display font-800 text-92 tracking-tight">
                Leadership &amp; Life Chapters
              </h2>
              <p className="mt-3 text-64 text-lg leading-relaxed max-w-[46ch]">
                Who I am away from the editor — ten years of classroom leadership, four
                years as college CR, 13+ campus events, NSS service camps, and a national
                stage at IIT Bombay.
              </p>
            </div>
            <button
              onClick={scrollToChapters}
              className="ml-auto rounded border border-white/10 px-5 py-2.5 text-base font-mono text-92 hover:bg-white/5 transition flex items-center gap-2"
              aria-label="Open Leadership & Life Chapters"
            >
              <BookOpen size={16} className="-mt-0.5" />
              Explore chapters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.leadership.map((lead, i) => {
              const num = i + 1;
              return (
                <motion.div
                  key={lead.role}
                  whileHover={{ y: -4 }}
                  className="surface rounded border border-white/10 p-5 shadow cursor-pointer select-none group"
                  onClick={() => openChapter(lead.role)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openChapter(lead.role);
                    }
                  }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="rounded border border-white/10 p-1 text-[10px] font-mono font-700 text-92">
                      {num}
                    </span>
                    <span className="text-xs font-mono font-700 text-64 uppercase tracking-wider">
                      {lead.org.split(' — ')[0]}
                    </span>
                  </div>
                  {/* Dedicated image placeholder frame — drop a real photo in here later. */}
                  <div className="relative h-32 rounded border border-dashed border-white/10 bg-[#0a0a0a]/40 mb-4 flex flex-col items-center justify-center group-hover:border-white/20 transition">
                    <Image size={20} className="mb-1 text-40" />
                    <span className="text-[9px] font-mono text-40 uppercase tracking-wider text-center">
                      Chapter photo
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-700 text-92 leading-tight">{lead.role}</h3>
                  <p className="mt-1 text-[10px] font-mono text-40 uppercase tracking-wider">
                    {lead.period}
                  </p>
                  <p className="mt-3 text-64 text-sm leading-relaxed line-clamp-2">{lead.detail}</p>
                  <span className="mt-4 inline-block text-[9px] font-mono text-64 flex items-center gap-1">
                    <ChevronRight size={12} /> Open chapter
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {openId && (
        <>
          <div
            className="fixed inset-0 z-50 bg-base/90 backdrop-blur-sm"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            className="fixed right-0 top-0 bottom-0 z-50 w-full md:w-[480px] bg-base border border-white/10 shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={ch?.role ?? 'Life chapter'}
          >
            <div className="sticky top-0 z-20 p-6 flex items-center justify-between border-b border-white/10 bg-base/90 backdrop-blur-md">
              <h2 className="text-xl font-display font-700 text-92">
                {ch?.role ?? openId}
              </h2>
              <button onClick={closeDrawer} className="rounded p-1.5 text-64 hover:text-92 hover:bg-white/10 transition" aria-label="Close chapter">
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 pt-16 pb-10 space-y-6">
              <div className="relative h-48 rounded border border-white/10 bg-[#0a0a0a]/40 mb-2 flex flex-col items-center justify-center">
                <Image size={24} className="mb-2 text-40" />
                <span className="text-[10px] font-mono text-40 uppercase tracking-wider">
                  {CHAPTER_IMAGES[openId ?? ''] ?? 'Chapter photo'}
                </span>
              </div>
              <p className="text-xs font-mono text-40 uppercase tracking-wider mb-1">
                {ch?.org ?? ''}
              </p>
              <p className="text-[10px] font-mono text-40 mb-4">
                {ch?.period ?? ''}
              </p>
              <p className="text-64 text-lg leading-relaxed">{ch?.detail ?? ''}</p>
              {chapterBullets.length > 0 && (
                <div className="border-t border-white/10 pt-5">
                  <h3 className="text-xs font-mono text-40 uppercase tracking-wider mb-3">
                    highlights
                  </h3>
                  <ul className="space-y-3 text-64 text-sm font-mono leading-relaxed">
                    {chapterBullets.map((b) => (
                      <li key={b} className="flex gap-3 py-2">
                        <span className="flex-shrink-0 mt-[0.15em] w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
