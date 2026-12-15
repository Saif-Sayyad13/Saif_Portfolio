'use client';

import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';

const BOOT_LINES = [
  '> booting saif.os',
  '> loading data/profile.ts ... ok',
  '> initializing neural mesh ... ok',
  '> syncing live data ... ok',
  '> saif-ai online — press esc to skip',
];

const TOTAL_MS = BOOT_LINES.length * 170 + 700;

export default function Boot({
  children,
}: {
  children: React.ReactNode;
}) {
  // The first render must be identical on server and client, so never read
  // window/sessionStorage here. Start visible everywhere; an effect hides the
  // overlay after hydration if it was already seen this session.
  const [visible, setVisible] = useState(true);
  const [line, setLine] = useState(0);

  const finish = useCallback(() => {
    sessionStorage.setItem('saif:booted', '1');
    setVisible(false);
  }, []);

  // reveal one line every 170ms
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => {
      setLine((l) => (l < BOOT_LINES.length - 1 ? l + 1 : l));
    }, 170);
    return () => clearTimeout(t);
  }, [visible, line]);

  // auto-finish once all lines have been shown
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(finish, TOTAL_MS);
    return () => clearTimeout(t);
  }, [visible, finish]);

  // Drop the overlay immediately after hydration if already booted this session.
  useEffect(() => {
    if (sessionStorage.getItem('saif:booted')) {
      setVisible(false);
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finish]);

  return (
    <>
      {visible && (
        <div
          className="fixed inset-0 z-50 bg-base flex flex-col justify-center items-center text-40 font-mono text-sm"
          role="status"
          aria-label="Booting"
        >
          <div className="w-full max-w-[64ch] px-6 mb-8">
            {BOOT_LINES.slice(0, line + 1).map((l) => (
              <div key={l} className="mb-2 whitespace-pre">
                {l}{l === BOOT_LINES[BOOT_LINES.length - 1] && <span className="animate-pulse">█</span>}
              </div>
            ))}
          </div>
          <button
            onClick={finish}
            className="rounded border border-white/10 px-4 py-1.5 text-[10px] uppercase tracking-wider hover:bg-white/5 transition"
            aria-label="Skip boot"
          >
            <X size={14} className="mr-1.5 -mt-0.5" /> skip
          </button>
          <style>{`
            @keyframes saifBootPulse {
              0% { opacity: 1; }
              50% { opacity: 0.35; }
              100% { opacity: 1; }
            }
            .animate-pulse { animation: saifBootPulse 1.2s infinite; }
          `}</style>
        </div>
      )}
      {children}
    </>
  );
}
