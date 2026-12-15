'use client';

import { useEffect, useState } from 'react';
import { motion, cubicBezier } from 'framer-motion';
import { Download, Bot } from 'lucide-react';
import { useMode } from '@/lib/mode-context';
import { profile } from '@/data/profile';
import Mesh3D from '@/components/mesh3d/Mesh3D';
import CopyButton from '@/components/ui/copy-button';

export function Hero() {
  const { config } = useMode();
  const [chatOpen, setChatOpen] = useState(false);
  const [morphKey, setMorphKey] = useState(0);

  // re-fade the copy when the mode changes so the switch feels purposeful
  useEffect(() => {
    setMorphKey((k) => k + 1);
  }, [config.id]);

  const openChat = () => {
    setChatOpen(true);
  };

  return (
    <section className="relative z-0 w-full min-h-[72vh] flex items-center justify-center overflow-hidden bg-base">
      <div className="absolute inset-0 w-full h-full -z-10">
        <Mesh3D mode={config.id} accent={config.accent} />
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 grid grid-cols-12 gap-x-8 gap-y-12 items-start">
        <div className="col-span-12 lg:col-span-7">
          <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-mono text-40 uppercase tracking-wider">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: config.accent }}
            />
            {profile.statusBadge}
          </div>
          <motion.h1
            key={String(morphKey)}
            className="mt-5 text-5xl lg:text-8xl font-display font-800 tracking-tight leading-[1.02] text-92"
            style={{ letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: cubicBezier(0.23, 1, 0.32, 1) }}
          >
            {config.headline}
          </motion.h1>
          <motion.p
            key={String(morphKey)}
            className="mt-6 text-64 text-lg lg:text-xl leading-relaxed max-w-[46ch]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: cubicBezier(0.23, 1, 0.32, 1) }}
          >
            {config.summary}
          </motion.p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={config.resume}
              className="rounded border border-white/10 px-6 py-3 text-base font-mono transition-colors hover:bg-white/5 hover:shadow"
            >
              <Download size={16} className="mr-2 -mt-0.5" />
              Download Resume
            </a>
            <button
              onClick={openChat}
              className="rounded border border-white/10 px-6 py-3 text-base font-mono transition-colors hover:bg-white/5 hover:shadow"
            >
              <Bot size={16} className="mr-2 -mt-0.5" />
              Talk to Saif-AI
            </button>
            <CopyButton email={profile.contact.email} />
          </div>
          {chatOpen && (
            <div
              className="mt-8 rounded border border-white/10 bg-white/3 p-5 text-64 text-sm leading-relaxed"
            >
              <div className="flex items-center gap-2 mb-3">
                <Bot size={16} className="-mt-0.5" />{' '}
                <span className="font-mono text-[10px] uppercase tracking-wider text-40">saif-ai</span>
              </div>
              <p className="mb-3">
                Grounded answers drawn only from Saif's verified data — experience, projects, and
                the current mode. The chat backend is connected in Phase 5; until then, the fastest
                route is email below.
              </p>
              <a
                href={`mailto:${profile.contact.email}?subject=Hiring%20Saif`}
                className="underline underline-offset-4 hover:text-92 transition"
              >
                {profile.contact.email}
              </a>
              <button
                onClick={() => setChatOpen(false)}
                className="mt-3 inline rounded border border-white/10 px-3 py-1 text-[10px] font-mono uppercase tracking-wider hover:bg-white/5 transition"
              >
                close
              </button>
            </div>
          )}
        </div>
        <div className="col-span-12 lg:col-span-5 hidden lg:block flex flex-col justify-between">
          <div className="text-40 text-right font-mono text-[11px] uppercase tracking-widest leading-relaxed">
            <a href={profile.contact.linkedin} className="hover:text-92 transition">
              linkedin.com/in/saifsayyad13
            </a>
            <a href={profile.contact.github} className="mt-2 hover:text-92 transition">
              github.com/Saif-Sayyad13
            </a>
          </div>
          <div className="text-[10px] font-mono text-40 uppercase tracking-wider">
            ● available for hire · b.tech ai '26
          </div>
        </div>
      </div>
    </section>
  );
}
