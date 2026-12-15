'use client';

import { profile } from '@/data/profile';

export function ProofStrip() {
  const live = profile.projects.filter((p) => p.status === 'Live').length;
  const ieee = profile.projects.find((p) => p.publication);

  return (
    <section className="border-t border-white/[0.06] bg-[#060608]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 items-start">
          {/* 01 · Dataset / research */}
          <div className="col-span-3">
            <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-[0.14em] mb-2">
              dataset trained
            </p>
            <p className="text-2xl font-display font-700 text-92 leading-[1.08]">23,000+</p>
            <p className="mt-1 text-[11px] font-mono text-[#A1A1AA]">
              UTKFace Images · {ieee?.name ? '81.12% IEEE CNN' : 'IEEE CNN'}
            </p>
          </div>
          {/* 02 · Repositories */}
          <div className="col-span-3">
            <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-[0.14em] mb-2">
              repositories
            </p>
            <p className="text-2xl font-display font-700 text-92 leading-[1.08]">26+</p>
            <p className="mt-1 text-[11px] font-mono text-[#A1A1AA]">GitHub · Python</p>
          </div>
          {/* 03 · Competition */}
          <div className="col-span-3">
            <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-[0.14em] mb-2">
              competition
            </p>
            <p className="text-2xl font-display font-700 text-92 leading-[1.08]">#12</p>
            <p className="mt-1 text-[11px] font-mono text-[#A1A1AA]">
              Across Asia — IIT Bombay · Mood Indigo 2025
            </p>
          </div>
          {/* 04 · Production systems */}
          <div className="col-span-3">
            <p className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-[0.14em] mb-2">
              production systems
            </p>
            <p className="text-2xl font-display font-700 text-92 leading-[1.08]">{live} Live</p>
            <p className="mt-1 text-[11px] font-mono text-[#A1A1AA]">AI systems in production</p>
          </div>
        </div>
      </div>
    </section>
  );
}
