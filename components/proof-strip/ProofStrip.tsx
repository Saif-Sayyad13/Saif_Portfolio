'use client';

import { profile } from '@/data/profile';

export function ProofStrip() {
  const live = profile.projects.filter((p) => p.status === 'Live').length;
  const ieee = profile.projects.find((p) => p.publication);

  return (
    <section className="border-t border-white/5 bg-white/3">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-6 items-start">
        <div className="rounded border border-white/10 bg-white/4 p-6 shadow">
          <p className="text-[10px] font-mono text-40 uppercase tracking-widest mb-2">publication</p>
          <p className="text-lg font-display font-700 text-92 leading-tight">
            {ieee?.name}
          </p>
          <p className="mt-3 text-[11px] font-mono text-64">{ieee?.tagline}</p>
        </div>
        <div className="rounded border border-white/10 bg-white/4 p-6 shadow">
          <p className="text-[10px] font-mono text-40 uppercase tracking-widest mb-2">competition</p>
          <p className="text-lg font-display font-700 text-92 leading-tight">
            Mood Indigo 2025 · IIT Bombay
          </p>
          <p className="mt-3 text-[11px] font-mono text-64">Rank #12 across Asia</p>
        </div>
        <div className="rounded border border-white/10 bg-white/4 p-6 shadow">
          <p className="text-[10px] font-mono text-40 uppercase tracking-widest mb-2">live deployments</p>
          <p className="text-3xl font-display font-800 text-92">{live}</p>
          <p className="mt-3 text-[11px] font-mono text-64">Despion AI · HealthBridge AI</p>
        </div>
        <div className="rounded border border-white/10 bg-white/4 p-6 shadow flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-mono text-40 uppercase tracking-widest mb-2">availability</p>
            <p className="text-lg font-display font-700 text-92">{profile.statusBadge}</p>
          </div>
          <div className="mt-4">
            <a
              href={profile.contact.linkedin}
              className="inline-flex items-center gap-2 rounded border border-white/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider hover:bg-white/5 transition"
            >
              linkedin
            </a>
            <a
              href={profile.contact.github}
              className="mt-2 inline-flex items-center gap-2 rounded border border-white/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider hover:bg-white/5 transition"
            >
              github
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
