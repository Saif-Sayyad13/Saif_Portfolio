'use client';

import { cn } from '@/lib/utils';
import { useMode } from '@/lib/mode-context';
import { useRouter } from 'next/navigation';
import { MODES, type Mode } from '@/lib/mode-config';
import { motion } from 'framer-motion';
import { Monitor, Layers, Headphones, ClipboardCheck, BookOpen } from 'lucide-react';
import { useChatUI } from '@/components/chat/ChatUIContext';

const ICONS: Record<string, React.ReactNode> = {
  'ai-ml': <Monitor size={14} className="-mt-0.5" />,
  dev: <Layers size={14} className="-mt-0.5" />,
  support: <Headphones size={14} className="-mt-0.5" />,
  qa: <ClipboardCheck size={14} className="-mt-0.5" />,
};

export function StickyDock() {
  const { mode, setMode } = useMode();
  const router = useRouter();
  const { isOpen } = useChatUI();

  // Hide the floating dock while the chat drawer is open so nothing overlaps it.
  if (isOpen) return null;

  return (
    <nav
      className="fixed right-6 bottom-6 z-40 flex flex-col gap-1.5 px-2.5 py-3 rounded-xl surface shadow"
      aria-label="Mode dock"
    >
      {Object.values(MODES).map((m) => {
        const active = mode === m.id;
        return (
          <motion.button
            key={m.id}
            onClick={() => {
              setMode(m.id as Mode);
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
      {/* Jump straight to the Beyond the Code life-chapters section from any page. */}
      <button
        onClick={() => {
          document.getElementById('life-chapters')?.scrollIntoView({
            behavior: 'smooth',
          });
        }}
        className="mt-1.5 flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-mono transition-colors border border-white/10 text-40 hover:text-92 hover:bg-white/6"
        title="Life chapters"
      >
        <BookOpen size={14} className="-mt-0.5" /> Chapters
      </button>
    </nav>
  );
}
