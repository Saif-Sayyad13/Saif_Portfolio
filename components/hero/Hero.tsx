'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, MessageCircle } from 'lucide-react';
import { useMode } from '@/lib/mode-context';
import { profile } from '@/data/profile';
import Mesh3D from '@/components/mesh3d/Mesh3D';
import { ChatPanel } from '@/components/chat/ChatPanel';

export function Hero() {
  const { config } = useMode();
  const [morphKey, setMorphKey] = useState(0);

  // re-fade the copy when the mode changes so the switch feels purposeful
  useEffect(() => {
    setMorphKey((k) => k + 1);
  }, [config.id]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const openChat = () => {
    // Handled by StickyTopNav via ChatUIContext; kept as a no-op fallback.
  };

  return (
    <section className="relative z-0 w-full overflow-hidden bg-base">
      <div className="absolute inset-0 w-full h-full -z-10">
        <Mesh3D mode={config.id} accent={config.accent} />
      </div>
      {/* Soft vignette so copy stays readable over the mesh. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-base/40 to-base" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid grid-cols-12 gap-x-8 gap-y-16 items-start">
          <div className="col-span-12 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0D0D11]/40 px-3 py-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: config.accent }}
                aria-hidden="true"
              />
              <span className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-[0.14em]">
                B.TECH CSE (AI) '26 • IEEE PUBLISHED RESEARCHER • PUNE, IN
              </span>
            </div>
            <motion.h1
              key={`headline-${morphKey}`}
              className="mt-5 font-display tracking-[-0.03em] leading-[1.08] text-92 font-700 max-w-none lg:max-w-[60ch]"
              style={{
                letterSpacing: '-0.03em',
                fontSize: 'clamp(2.75rem, 8vw, 5.25rem)',
                fontWeight: 700,
              }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              {config.headline}
            </motion.h1>
            <motion.p
              key={`summary-${morphKey}`}
              className="mt-6 text-[#A1A1AA] text-lg lg:text-xl leading-relaxed max-w-[48ch]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            >
              {config.summary}
            </motion.p>
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={scrollToContact}
                className="btn-secondary text-xs font-700 tracking-tight"
              >
                Explore Work
              </button>
              <button
                onClick={openChat}
                className="flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0D0D11] px-4 py-2.5 text-[11px] font-mono text-92 hover:bg-white/5 hover:text-white transition"
                aria-label="Open saif-ai assistant (⌘K)"
              >
                <MessageCircle size={14} className="-mt-0.5" />
                <span className="font-700">⌘K</span> saif-ai
              </button>
              <a href={config.resume} className="btn-primary text-xs font-700 tracking-tight">
                <Download size={16} className="mr-2 -mt-0.5" />
                Download Role Resume
              </a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 hidden lg:block flex flex-col justify-between">
            <div className="text-right">
              <a
                href={profile.contact.linkedin}
                className="text-[#E4E4E7] text-xs font-mono hover:text-[#FAFAFA] transition block mb-2"
              >
                linkedin.com/in/saifsayyad13
              </a>
              <a
                href={profile.contact.github}
                className="text-[#E4E4E7] text-xs font-mono hover:text-[#FAFAFA] transition block mb-2"
              >
                github.com/Saif-Sayyad13
              </a>
              <a
                href="/chapters"
                className="text-[#E4E4E7] text-xs font-mono hover:text-[#FAFAFA] transition block"
              >
                Beyond the Code chapters
              </a>
            </div>
            <div className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-[0.14em]">
              ● available for hire · b.tech ai '26
            </div>
          </div>
        </div>
        <ChatPanel />
      </div>
    </section>
  );
}
