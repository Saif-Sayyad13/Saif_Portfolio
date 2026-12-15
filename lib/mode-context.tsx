'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { type Mode, modeForPath, MODES, type ModeConfig } from '@/lib/mode-config';

interface ModeContextValue {
  mode: Mode;
  config: ModeConfig;
  setMode: (next: Mode) => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mode, setMode] = useState<Mode>(() => modeForPath(pathname));
  const config = MODES[mode];

  // Keep the persistent layout in sync with the URL (back/forward, direct nav).
  useEffect(() => {
    const next = modeForPath(pathname);
    if (next !== mode) setMode(next);
  }, [pathname, mode]);

  const setModeRef = useRef(setMode);
  setModeRef.current = setMode;

  return (
    <ModeContext.Provider value={{ mode, config, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error('useMode must be used within a ModeProvider');
  return ctx;
}
