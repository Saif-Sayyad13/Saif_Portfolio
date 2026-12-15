'use client';

import { useEffect, useRef, useState } from 'react';

const STAGES: Array<{ id: string; label: string; x: number }> = [
  { id: 'stack', label: 'Call Stack', x: 60 },
  { id: 'web', label: 'Web APIs', x: 180 },
  { id: 'micro', label: 'Microtask Queue', x: 300 },
  { id: 'callback', label: 'Callback Queue', x: 420 },
];

export default function EventLoopDebugger() {
  const [running, setRunning] = useState(false);
  const [stage, setStage] = useState<string>('stack');
  const frameRef = useRef<number | null>(null);

  const start = () => {
    setRunning(true);
    setStage('stack');
    const startTime = Date.now();
    const loop = () => {
      const elapsed = (Date.now() - startTime) % 6000;
      let next: string;
      if (elapsed < 1200) next = 'stack';
      else if (elapsed < 2400) next = 'web';
      else if (elapsed < 3600) next = 'micro';
      else next = 'callback';
      setStage(next);
      frameRef.current = requestAnimationFrame(loop);
    };
    frameRef.current = requestAnimationFrame(loop);
  };

  const stop = () => {
    setRunning(false);
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    setStage('stack');
  };

  useEffect(() => {
    if (running) start();
    return () => stop();
  }, [running]);


  return (
    <section className="surface p-6 shadow border border-white/15">
      <div className="mb-6">
        <h3 className="text-xs font-mono font-bold text-[#A1A1AA] uppercase tracking-wider mb-2">
          JS Event Loop Debugger
        </h3>
        <p className="text-zinc-400 text-sm font-mono leading-relaxed">
          Watch how asynchronous JavaScript moves between the Call Stack, Web APIs, Microtask Queue,
          and Callback Queue in real time.
        </p>
      </div>
      <div className="flex flex-col items-center gap-4 mb-8">
        <div className="relative w-full max-w-[640px] h-48">
          {STAGES.map((s) => (
            <div
              key={s.id}
              className={`absolute left-[${s.x}px] top-10 w-24 rounded-lg border p-3 flex flex-col items-center gap-1 transition-all ${
                stage === s.id
                  ? 'ring-2 ring-[#7C8CFF] bg-[#7C8CFF]/20 border-[#7C8CFF]/60 shadow'
                  : 'bg-[#0A0A0B]/60 border-white/10'
              }`}
            >
              <span className="text-[10px] font-mono font-bold text-[#A1A1AA] uppercase tracking-wider">
                {s.label}
              </span>
              <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                {stage === s.id && (
                  <div className="h-full bg-[#7C8CFF] animate-pulse" />
                )}
              </div>
            </div>
          ))}
          {/* Arrows between stages. */}
          <div className="absolute top-32 left-24 w-96 h-1 bg-white/10" />
          <div className="absolute top-32 left-108 w-96 h-1 bg-white/10" />
          <div className="absolute top-32 left-204 w-96 h-1 bg-white/10" />
          <div className="absolute top-32 left-24 w-1 h-20 bg-white/10" />
          <div className="absolute top-32 left-432 w-1 h-20 bg-white/10" />
          <div className="absolute top-12 left-424 w-96 h-1 bg-white/10" />
        </div>
        <div className="flex gap-3">
          <button
            onClick={running ? stop : start}
            className="rounded border border-white/15 px-4 py-2 text-[11px] font-mono font-bold text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/30 transition"
          >
            {running ? 'Pause' : 'Run'}
          </button>
          <span className={`text-[11px] font-mono ${stage === 'stack' ? 'text-[#3DDC97]' : 'text-zinc-600'}`}>
            ● {stage.charAt(0).toUpperCase() + stage.slice(1)} active
          </span>
        </div>
      </div>
      <div className="border border-white/10 rounded-lg bg-[#0A0A0B]/60 p-4">
        <p className="text-[10px] font-mono font-bold text-[#A1A1AA] uppercase tracking-wider mb-3">
          Example
        </p>
        <pre className="p-3 overflow-x-auto rounded border border-white/5 bg-[#050507] text-[11px] font-mono text-zinc-300">
{`console.log('1: start');

setTimeout(() => {
  console.log('2: timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('3: microtask');
});

console.log('4: end');`}
        </pre>
        <p className="mt-3 text-[11px] font-mono text-zinc-400 leading-relaxed">
          Output order: 1 → 4 → 3 → 2. Synchronous code runs first, then microtasks (promises), then
          macrotasks (setTimeout) from the callback queue.
        </p>
      </div>
    </section>
  );
}
