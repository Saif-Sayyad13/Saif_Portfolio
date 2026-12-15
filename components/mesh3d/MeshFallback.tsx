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
      {/* One subtle gradient only — allowed in the hero background. */}
      <div
        className="absolute -top-1/4 -left-1/4 w-[700px] h-[700px] rounded-full blur-[72px]"
        style={{
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          opacity: reduced ? 0.35 : 0.5,
        }}
      />
      <div
        className="absolute -bottom-1/6 -right-1/6 w-[500px] h-[500px] rounded-full blur-[56px]"
        style={{
          background: `radial-gradient(circle, #ffffff1a 0%, transparent 70%)`,
          opacity: reduced ? 0.2 : 0.35,
        }}
      />
      {!reduced && (
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-white/5 animate-pulse"
          style={{
            animationName: 'saifFallDrift',
            animationDuration: '10s',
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
