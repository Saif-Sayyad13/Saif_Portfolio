'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Search, X, ArrowRight, Monitor, Layers, Headphones, Download, Mail } from 'lucide-react';
import { MODES } from '@/lib/mode-config';
import { profile } from '@/data/profile';

interface Command {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  shortcut?: string;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const commands = useMemo<Command[]>(() => [
    {
      id: 'ai-ml',
      label: 'AI / ML mode',
      description: 'Switch to AI/ML engineer view',
      icon: <Monitor size={14} className="-mt-0.5" />,
      run: () => router.push('/'),
    },
    {
      id: 'dev',
      label: 'Developer mode',
      description: 'Switch to full-stack Python view',
      icon: <Layers size={14} className="-mt-0.5" />,
      run: () => router.push('/dev'),
    },
    {
      id: 'support',
      label: 'Support mode',
      description: 'Switch to support & solutions view',
      icon: <Headphones size={14} className="-mt-0.5" />,
      run: () => router.push('/support'),
    },
    {
      id: 'resume',
      label: 'Download resume',
      description: 'Save the current mode resume as PDF',
      icon: <Download size={14} className="-mt-0.5" />,
      run: () => router.push(`/resume/${MODES[pathname as keyof typeof MODES]?.id ?? 'ai-ml'}`),
    },
    {
      id: 'chat',
      label: 'Talk to Saif-AI',
      description: 'Open the portfolio assistant',
      icon: <Mail size={14} className="-mt-0.5" />,
      run: () => {},
    },
    {
      id: 'contact',
      label: 'Contact Saif',
      description: `Email ${profile.contact.email}`,
      icon: <Mail size={14} className="-mt-0.5" />,
      run: () => {
        window.location.href = `mailto:${profile.contact.email}?subject=Hiring%20Saif`;
      },
    },
  ], [pathname, router]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q),
    );
  }, [query, commands]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      setQuery('');
      setSelectedIndex(0);
      inputRef.current?.focus();
    }
  };

  const handleSelect = useCallback(
    (cmd: Command) => {
      cmd.run();
      setOpen(false);
      setQuery('');
    },
    [],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ctrl/Cmd + K to toggle
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggle();
        return;
      }
      if (!open) return;

      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % filtered.length);
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSelect(filtered[selectedIndex]);
        return;
      }
    },
    [open, filtered, selectedIndex, handleSelect, toggle],
  );

  // Close when clicking outside
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (open && wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const activeMode = MODES[pathname as keyof typeof MODES] ?? MODES['ai-ml'];

  return (
    <>
      {/* Global trigger hint (only visible on focus) */}
      <button
        onClick={toggle}
        className="absolute -top-11 left-4 z-50 rounded border border-white/10 bg-white/8 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 transition"
        aria-label="Open command palette (⌘K / Ctrl+K)"
        title="Command palette"
        data-testid="command-palette-trigger"
      >
        <Search size={13} className="-mt-0.5 mr-1" /> Command palette
      </button>

      {open && (
        <div
          ref={wrapperRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-base/80 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div
            className="w-full max-w-md rounded-xl border border-white/10 bg-white/8 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
              <Search size={16} className="text-40" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search or navigate…"
                className="flex-1 bg-transparent text-92 text-sm font-mono outline-none placeholder-64"
              />
              <button
                onClick={() => setOpen(false)}
                className="rounded p-1.5 text-64 hover:text-92 hover:bg-white/10 transition"
                aria-label="Close command palette"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <div className="px-5 py-4 text-center text-64 text-sm font-mono">
                  No matches
                </div>
              ) : (
                filtered.map((cmd, i) => {
                  const isSelected = i === selectedIndex;
                  const activeModeMatch = cmd.id === activeMode.id;
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => handleSelect(cmd)}
                      onMouseEnter={() => setSelectedIndex(i)}
                      className={`w-full flex items-center gap-3 px-5 py-3 text-left transition ${
                        isSelected
                          ? 'bg-white text-base shadow'
                          : activeModeMatch
                          ? 'text-40 border-l-2 border-white/30 pl-4'
                          : 'text-64 hover:text-92 hover:bg-white/5 hover:border-l-2 hover:border-white/10 pl-4 border-l-2 border-transparent'
                      }`}
                    >
                      <div className="flex-shrink-0">{cmd.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-mono leading-tight">
                          {cmd.label}
                          {activeModeMatch && <span className="ml-2 text-[9px] uppercase tracking-wider opacity-70">active</span>}
                        </p>
                        <p className="text-[10px] font-mono text-40 truncate">
                          {cmd.description}
                        </p>
                      </div>
                      <ArrowRight size={12} className="flex-shrink-0 opacity-0 group-hover:opacity-100" />
                    </button>
                  );
                })
              )}
            </div>
            <div className="border-t border-white/10 px-5 py-3 text-[10px] font-mono text-40">
              ⌘K / Ctrl+K to open · Esc to close
            </div>
          </div>
        </div>
      )}
    </>
  );
}
