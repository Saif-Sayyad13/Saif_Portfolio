'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useMode } from '@/lib/mode-context';
import { MODES, type Mode } from '@/lib/mode-config';
import { useChatUI } from '@/components/chat/ChatUIContext';
import { motion } from 'framer-motion';
import {
  Monitor,
  Layers,
  ClipboardCheck,
  Headphones,
  BookOpen,
  MessageCircle,
  Download,
} from 'lucide-react';

const NAV_ROUTES: Array<{
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
}> = [
  { id: 'ai-ml', label: 'AI / ML', path: '/', icon: <Monitor size={13} className="-mt-0.5" /> },
  { id: 'dev', label: 'Full-Stack', path: '/dev', icon: <Layers size={13} className="-mt-0.5" /> },
  { id: 'qa', label: 'QA & Testing', path: '/qa', icon: <ClipboardCheck size={13} className="-mt-0.5" /> },
  { id: 'support', label: 'Support', path: '/support', icon: <Headphones size={13} className="-mt-0.5" /> },
  {
    id: 'chapters',
    label: 'Beyond the Code',
    path: '/chapters',
    icon: <BookOpen size={13} className="-mt-0.5" />,
  },
];

export function StickyTopNav() {
  const { mode, setMode } = useMode();
  const { setIsOpen } = useChatUI();
  const router = useRouter();
  const pathname = usePathname();

  const resumePath = MODES[mode as Mode].resume;

  const isActive = (route: typeof NAV_ROUTES[number]) => {
    if (route.id === 'chapters') return pathname === '/chapters';
    return mode === route.id;
  };

  const handleNav = (route: typeof NAV_ROUTES[number]) => {
    if (route.id === 'chapters') {
      router.push(route.path);
      return;
    }
    setMode(route.id as Mode);
    router.push(route.path);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#060608]/80 backdrop-blur-xl backdrop-blur-borders supports-[backdrop-filter]:bg-[#060608]/70">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left: name + live availability pulse. */}
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="flex flex-col items-start"
            onClick={(e) => {
              if (mode !== 'ai-ml') e.preventDefault();
            }}
          >
            <span className="font-mono text-[13px] font-700 text-92 tracking-tight">SAIF SAYYAD</span>
          </a>
          <span className="inline-flex items-center gap-1.5 rounded border border-[#3DDC97]/30 bg-[#3DDC97]/10 px-2.5 py-0.5 text-[10px] font-mono text-[#3DDC97] uppercase tracking-[0.14em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3DDC97] animate-pulse" aria-hidden="true" />
            Available for 2026 Roles
          </span>
        </div>

        {/* Center: 5-route pill switcher. */}
        <div className="hidden md:flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0D0D11]/50 px-1">
          {NAV_ROUTES.map((route) => {
            const active = isActive(route);
            return (
              <motion.button
                key={route.id}
                onClick={() => handleNav(route)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  active
                    ? 'bg-white text-[#09090B] font-700 shadow-sm'
                    : 'text-[#A1A1AA] hover:text-92 hover:bg-white/5'
                }`}
                aria-pressed={active}
                aria-label={`Switch to ${route.label}`}
              >
                {route.icon} {route.label}
              </motion.button>
            );
          })}
        </div>

        {/* Right: ⌘K AI assistant trigger + Resume button. */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0D0D11] px-3 py-1.5 text-[11px] font-mono text-92 hover:bg-white/5 hover:text-white transition"
            aria-label="Open saif-ai assistant (⌘K)"
            title="Talk to saif-ai (⌘K)"
          >
            <MessageCircle size={14} className="-mt-0.5" />
            <span className="font-700">⌘K</span> saif-ai
          </button>
          <a
            href={resumePath}
            className="btn-primary px-5 py-2.5 text-xs font-700 tracking-tight"
          >
            <Download size={14} className="mr-2 -mt-0.5" />
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
