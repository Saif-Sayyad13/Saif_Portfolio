'use client';

import { cn } from '@/lib/utils';
import { useMode } from '@/lib/mode-context';
import { useRouter } from 'next/navigation';
import { MODES, type Mode } from '@/lib/mode-config';
import { motion } from 'framer-motion';
import { Monitor, Layers, Headphones, ClipboardCheck } from 'lucide-react';

const ICONS: Record<string, React.ReactNode> = {
  'ai-ml': <Monitor size={15} className="-mt-0.5" />,
  dev: <Layers size={15} className="-mt-0.5" />,
  support: <Headphones size={15} className="-mt-0.5" />,
  qa: <ClipboardCheck size={15} className="-mt-0.5" />,
};

export function ModeSwitcher({ className }: { className?: string }) {
  const { mode, setMode } = useMode();
  const router = useRouter();

  const segments = Object.values(MODES).map((m) => {
    const active = mode === m.id;
    return (
      <motion.button
        key={m.id}
        onClick={() => {
          setMode(m.id as Mode);
          router.push(m.path);
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className={cn(
          'relative flex items-center gap-2.5 px-5 py-2 rounded-lg text-sm font-mono transition-colors',
          active
            ? 'bg-white text-base shadow'
            : 'text-40 hover:text-64 hover:bg-white/5'
        )}
        aria-pressed={active}
        aria-label={`Switch to ${m.label} mode`}
      >
        {ICONS[m.id]} {m.label}
        {active && (
          <span className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-current opacity-80" />
        )}
      </motion.button>
    );
  });

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1.5 rounded-xl surface shadow',
        className
      )}
      role="segmented-control"
      aria-label="Role switcher"
    >
      {segments}
    </div>
  );
}
