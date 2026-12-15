'use client';

import { cn } from '@/lib/utils';
import { useMode } from '@/lib/mode-context';
import { useRouter } from 'next/navigation';
import { MODES } from '@/lib/mode-config';
import { motion } from 'framer-motion';
import { Monitor, Layers, Headphones, Bot } from 'lucide-react';

const ICONS: Record<string, React.ReactNode> = {
  'ai-ml': <Monitor size={14} className="-mt-0.5" />,
  dev: <Layers size={14} className="-mt-0.5" />,
  support: <Headphones size={14} className="-mt-0.5" />,
};

export function StickyDock() {
  const { mode, setMode } = useMode();
  const router = useRouter();

  return (
    <nav
      className="fixed right-6 bottom-6 z-40 flex flex-col gap-1.5 px-2.5 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm shadow"
      aria-label="Mode dock"
    >
      {Object.values(MODES).map((m) => {
        const active = mode === m.id;
        return (
          <motion.button
            key={m.id}
            onClick={() => {
              setMode(m.id as 'ai-ml' | 'dev' | 'support');
              router.push(m.path);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              'flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-mono transition-colors',
              active
                ? 'bg-white text-base shadow'
                : 'text-40 hover:text-64 hover:bg-white/6'
            )}
            aria-pressed={active}
            title={`Switch to ${m.label}`}
          >
            {ICONS[m.id]} {m.label}
          </motion.button>
        );
      })}
      <button
        onClick={() => {}}
        className="mt-2.5 flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-white/10 text-sm font-mono text-64 hover:text-92 hover:bg-white/6 transition"
        title="Talk to Saif-AI (Phase 5)"
        disabled
        aria-disabled="true"
      >
        <Bot size={14} className="-mt-0.5" /> saif-ai
      </button>
    </nav>
  );
}
