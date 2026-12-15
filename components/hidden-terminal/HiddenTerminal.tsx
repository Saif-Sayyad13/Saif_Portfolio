'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Terminal, Power } from 'lucide-react';
import { profile } from '@/data/profile';

type TerminalMessage = { id: string; text: string; type: 'input' | 'output' | 'error' | 'info' };

const WELCOME = `saif@portfolio:~$ _
Type 'help' for available commands. Press \` to hide.`;

const HELP = `Available commands:
  help      Show this help message
  whoami    Show who Saif is
  projects  List key projects
  contact   Show contact details
  clear     Clear the terminal
  exit      Hide the terminal`;

const WHOAMI = `Saif Sayyad — AI/ML engineer, full-stack developer, IEEE-published researcher.
B.Tech AI '26 · Pune, India · Available for hire`;

const PROJECTS = `Despion AI     Multi-tenant RAG platform (FastAPI, pgvector, Gemini) — Live
HealthBridge AI Symptom-analysis platform (FastAPI, Streamlit, Groq) — Live
Skin Tone CNN   IEEE-published CV research — 81.12% accuracy on 23k+ images`;

const CONTACT = `Email:    ${profile.contact.email}
Phone:    ${profile.contact.phone}
Location: ${profile.contact.location}
LinkedIn: ${profile.contact.linkedin}
GitHub:   ${profile.contact.github}`;

export function HiddenTerminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalMessage[]>([
    { id: 'welcome', text: WELCOME, type: 'info' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ctrl + backtick to toggle
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        toggle();
        return;
      }
      if (!open) return;

      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const value = input.trim();
        setHistory((prev) => [
          ...prev,
          { id: crypto.randomUUID(), text: `saif@portfolio:~$ ${value}`, type: 'input' },
        ]);
        setInput('');
        const output = runCommand(value);
        setHistory((prev) => [...prev, output]);
        scrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
        return;
      }
    },
    [input, toggle],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [history]);

  const runCommand = (cmd: string): TerminalMessage => {
    const c = cmd.toLowerCase().trim();
    if (!c) return { id: crypto.randomUUID(), text: '', type: 'output' };
    switch (c) {
      case 'help':
        return { id: crypto.randomUUID(), text: HELP, type: 'output' };
      case 'whoami':
        return { id: crypto.randomUUID(), text: WHOAMI, type: 'output' };
      case 'projects':
        return { id: crypto.randomUUID(), text: PROJECTS, type: 'output' };
      case 'contact':
        return { id: crypto.randomUUID(), text: CONTACT, type: 'output' };
      case 'clear':
        setHistory([{ id: 'welcome', text: WELCOME, type: 'info' }]);
        return { id: crypto.randomUUID(), text: '', type: 'output' };
      case 'exit':
        setOpen(false);
        return {
          id: crypto.randomUUID(),
          text: 'Terminal hidden. Press Ctrl+` to reopen.',
          type: 'info',
        };
      default:
        return {
          id: crypto.randomUUID(),
          text: `command not found: ${cmd}\nType 'help' for available commands.`,
          type: 'error',
        };
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-base text-92 font-mono text-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Hidden terminal"
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-base/95 backdrop-blur">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="-mt-0.5" />
          <span className="font-bold">saif.os — hidden terminal</span>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => {
              setHistory([{ id: 'welcome', text: WELCOME, type: 'info' }]);
              setInput('');
            }}
            className="rounded px-2.5 py-1 text-[10px] hover:bg-white/5 transition"
            title="Clear"
          >
            <Power size={14} strokeWidth={2} />
          </button>
          <button
            onClick={toggle}
            className="rounded px-2.5 py-1 text-[10px] hover:bg-white/5 transition"
            title="Close terminal"
            aria-label="Close hidden terminal"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 space-y-2" ref={scrollRef}>
        {history.map((msg) => (
          <div key={msg.id} className="whitespace-pre break-words">
            {msg.type === 'input' && <span className="text-40">&gt;</span>}
            <span
              className={
                msg.type === 'error'
                  ? 'text-ff6b6b'
                  : msg.type === 'info'
                  ? 'text-64'
                  : 'text-92'
              }
            >
              {msg.text}
            </span>
            {msg.type === 'input' && '"'}
          </div>
        ))}
        <div className="flex items-center gap-2">
          <span className="text-40">&gt;</span> $
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent text-92 outline-none w-min flex-1"
            placeholder="type a command…"
          />
          <span className="text-[10px] text-40 uppercase tracking-wider opacity-50">
            ctrl+` to hide
          </span>
        </div>
      </div>
    </div>
  );
}
