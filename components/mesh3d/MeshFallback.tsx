'use client';

import { useEffect, useState } from 'react';

interface MeshFallbackProps {
  accent: string;
}

export function MeshFallback({ accent }: MeshFallbackProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const h = () => setReduced(mq.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  return (
    <div className="w-full h-full bg-base overflow-hidden relative">
      {/* Subtle accent-tinted gradients only — kept small and faint so they never
          compete with foreground content. */}
      <div
        className="absolute -top-1/6 -left-1/6 w-[420px] h-[420px] rounded-full blur-[64px]"
        style={{
          background: `radial-gradient(circle, ${accent}1a 0%, transparent 70%)`,
          opacity: reduced ? 0.2 : 0.25,
        }}
      />
      <div
        className="absolute -bottom-1/5 -right-1/6 w-[340px] h-[340px] rounded-full blur-[56px]"
        style={{
          background: `radial-gradient(circle, ${accent}0f 0%, transparent 70%)`,
          opacity: reduced ? 0.15 : 0.18,
        }}
      />
      {!reduced && (
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full border border-white/4 animate-pulse"
          style={{
            animationName: 'saifFallDrift',
            animationDuration: '12s',
            animationIterationCount: 'infinite',
            animationDirection: 'alternate',
            animationTimingFunction: 'ease-in-out',
          }}
        />
      )}
      <style>{`
        @keyframes saifFallDrift {
          0% { transform: translate(-50%, -50%) translatex(0) translatey(0); }
          100% { transform: translate(-50%, -50%) translatex(16px) translatey(-20px); }
        }
      `}</style>
    </div>
  );
}
