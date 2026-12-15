'use client';

import { useEffect, useState } from 'react';
import { motion, cubicBezier } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import { useMode } from '@/lib/mode-context';
import { profile } from '@/data/profile';
import Mesh3D from '@/components/mesh3d/Mesh3D';
import CopyButton from '@/components/ui/copy-button';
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

  return (
    <section className="relative z-0 w-full min-h-[72vh] flex items-center justify-center overflow-hidden bg-base">
      <div className="absolute inset-0 w-full h-full -z-10">
        <Mesh3D mode={config.id} accent={config.accent} />
      </div>
      {/* Dark overlay gradient so the headline stays readable over the mesh. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-base/60 via-base/30 to-base/20" />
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
            key={`headline-${morphKey}`}
            className="mt-5 font-display tracking-tight leading-[1.02] text-92 max-w-none lg:max-w-[60%]"
            style={{
              letterSpacing: '-0.03em',
              fontSize: 'clamp(2.5rem, 6vw, 5.25rem)',
              fontWeight: 700,
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 3,
              overflow: 'hidden',
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: cubicBezier(0.23, 1, 0.32, 1) }}
          >
            {config.headline}
          </motion.h1>
          <motion.p
            key={`summary-${morphKey}`}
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
              className="btn-primary"
            >
              <Download size={16} className="mr-2 -mt-0.5" />
              Download Resume
            </a>
            <button
              onClick={scrollToContact}
              className="btn-secondary"
            >
              <Mail size={16} className="mr-2 -mt-0.5" />
              Contact
            </button>
            <ChatPanel />
            <CopyButton email={profile.contact.email} />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5 hidden lg:block flex flex-col justify-between">
          <div className="text-40 text-right font-mono text-[11px] uppercase tracking-widest leading-relaxed">
            <a href={profile.contact.linkedin} className="text-[#E4E4E7] hover:text-[#FAFAFA] transition">
              linkedin.com/in/saifsayyad13
            </a>
            <a href={profile.contact.github} className="mt-2 text-[#E4E4E7] hover:text-[#FAFAFA] transition">
              github.com/Saif-Sayyad13
            </a>
            <a
              href="/chapters"
              className="mt-2 block text-[#E4E4E7] hover:text-[#FAFAFA] transition"
            >
              Beyond the Code chapters
            </a>
          </div>
          <div className="text-[10px] font-mono text-[#A1A1AA] uppercase tracking-wider">
            ● available for hire · b.tech ai '26
          </div>
        </div>
      </div>
    </section>
  );
}
