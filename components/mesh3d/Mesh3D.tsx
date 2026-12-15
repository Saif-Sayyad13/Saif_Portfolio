'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { MeshFallback } from './MeshFallback';

const Mesh3DClient = dynamic(
  () => import('./Mesh3DClient').then((mod) => mod.default),
  { ssr: false, loading: () => <MeshFallback accent="#7C8CFF" /> }
);

export type Mode = 'ai-ml' | 'dev' | 'support' | 'qa';

export default function Mesh3D({ mode, accent }: { mode: Mode; accent: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  // matchMedia / navigator.connection are read in effects, never during render,
  // so the first render matches between server and client.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const h = () => setReduced(mq.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);

  useEffect(() => {
    setLowPower(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true,
    );
  }, []);

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    if (ref.current) {
      observer = new IntersectionObserver(
        (ents) => setPaused(!ents[0]?.isIntersecting),
        { threshold: 0 }
      );
      observer.observe(ref.current);
    }
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  if (reduced || lowPower) {
    return <MeshFallback accent={accent} />;
  }

  return (
    <div ref={ref} className="w-full h-full">
      <Mesh3DClient mode={mode} accent={accent} paused={paused} />
    </div>
  );
}
