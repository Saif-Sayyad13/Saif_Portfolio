'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useMode } from '@/lib/mode-context';
import { Send, MessageCircle, X, Bot, Copy, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  error?: boolean;
}

const STARTER_PROMPTS = [
  'Ask about my system architecture experience',
  'Summarize my top projects',
  'What is Despion AI and how does it work?',
  'How can I hire Saif?',
];

/* ---------------------------------------------------------------- */
/*  Minimal markdown renderer — code blocks, inline code, bold,     */
/*  paragraphs. Kept dependency-free for a tight, auditable bundle. */
/* ---------------------------------------------------------------- */

function renderMarkdown(content: string): React.ReactNode {
  const codeBlockRegex = /```(\w+)?\n([\s\S]*?)\n```/g;
  const segments: Array<{ type: 'text' | 'code'; lang?: string; body: string }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = codeBlockRegex.exec(content))) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', body: content.slice(lastIndex, match.index) });
    }
    segments.push({ type: 'code', lang: match[1] ?? undefined, body: match[2] });
    lastIndex = codeBlockRegex.lastIndex;
  }
  if (lastIndex < content.length) {
    segments.push({ type: 'text', body: content.slice(lastIndex) });
  }

  return (
    <div>
      {segments.map((seg, i) => {
        if (seg.type === 'code') {
          return (
            <div key={i} className="code-block my-3 overflow-hidden rounded border border-white/10 bg-[#050508]">
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/5 bg-[#08080a]/60 text-[10px] font-mono text-40 uppercase tracking-wider">
                <span>{seg.lang ?? 'text'}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigator.clipboard.writeText(seg.body);
                  }}
                  className="rounded px-2 py-0.5 hover:bg-white/5 transition"
                  title="Copy code"
                >
                  <Copy size={12} strokeWidth={2} />
                </button>
              </div>
              <pre className="p-3 overflow-x-auto text-[11px] font-mono text-64"><code>{seg.body}</code></pre>
            </div>
          );
        }

        // Inline formatting for text segments: bold, inline code, paragraphs.
        const inline = (body: string): React.ReactNode => {
          const parts = body.split(/(`[^`]+`|\*\*[^*]+\*\*)/);
          return (
            <span className="text-80 leading-relaxed">
              {parts.map((part, j) => {
                if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
                  return (
                    <code key={j} className="mx-0.5 rounded bg-white/5 px-1 py-0.5 text-[11px] font-mono text-92">
                      {part.slice(1, -1)}
                    </code>
                  );
                }
                if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
                  return (
                    <strong key={j} className="text-92 font-600">
                      {part.slice(2, -2)}
                    </strong>
                  );
                }
                return <span key={j}>{part}</span>;
              })}
            </span>
          );
        };

        return (
          <div key={i} className="mb-3 whitespace-pre-line break-words">
            {seg.body.split('\n\n').map((para, k) => (
              <p key={k} className={k === 0 ? '' : 'mt-2'}>
                {inline(para)}
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function ChatPanel() {
  const { mode, config } = useMode();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const [rateLimited, setRateLimited] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const chips = STARTER_PROMPTS;

  // Global keyboard shortcuts: Cmd/Ctrl+K to toggle, Esc to close.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (open && e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Auto-scroll to the newest message.
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, sending, open]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      inputRef.current?.focus();
    } else {
      setLastError(null);
    }
  };

  const addSystemMessage = (content: string) => {
    const id = `sys-${crypto.randomUUID()}`;
    setMessages((prev) => [...prev, { id, role: 'assistant', content, error: true }]);
  };

  const handleSend = useCallback(
    async (text?: string) => {
      const value = (text ?? input).trim();
      if (!value || sending) return;

      const userMessage: Message = { role: 'user', content: value, id: crypto.randomUUID() };
      setMessages((prev) => [...prev, userMessage]);
      setInput('');
      setSending(true);
      setRateLimited(false);
      setLastError(null);
      inputRef.current?.focus();

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ message: value, mode }),
        });

        let data: { reply?: string; source?: string; rateLimited?: boolean; error?: string };
        try {
          data = await res.json();
        } catch {
          data = {};
        }

        if (!res.ok || !data.reply) {
          const errMsg = data.error || 'Could not reach a response just now.';
          setLastError(errMsg);
          addSystemMessage(errMsg);
          return;
        }

        const reply = data.reply;
        setSource(data.source ?? null);
        setRateLimited(!!data.rateLimited);
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: reply, id: crypto.randomUUID() },
        ]);
      } catch {
        const errMsg = 'Connection trouble. Check your network, or email Saif directly.';
        setLastError(errMsg);
        addSystemMessage(errMsg);
      } finally {
        setSending(false);
      }
    },
    [input, mode, sending],
  );

  const retryLast = () => {
    if (!lastError) return;
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (lastUser) handleSend(lastUser.content);
  };

  const sendChip = (text: string) => {
    setInput(text);
    handleSend(text);
  };

  if (!open) {
    return (
      <button
        onClick={toggle}
        className="rounded border border-white/10 bg-white/6 px-5 py-2.5 text-base font-mono text-92 hover:bg-white/8 transition flex items-center gap-2"
        aria-label={open ? 'Close chat' : 'Open Saif-AI chat'}
        title="Talk to Saif-AI (⌘K)"
      >
        <MessageCircle size={16} className="-mt-0.5" />
        Talk to Saif-AI
      </button>
    );
  }

  return (
    <>
      {/* Backdrop dim — solid, high contrast, blocks background bleed. */}
      <div
        className="fixed inset-0 z-45 bg-black/60 backdrop-blur-md"
        onClick={toggle}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className="fixed right-0 top-0 bottom-0 z-50 w-full md:w-[460px] bg-obsidian border-l border-white/10 shadow-2xl flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Saif-AI chat"
      >
        <div className="flex items-center justify-between gap-2 rounded-t-xl bg-white/4 px-5 py-3.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Bot size={15} className="-mt-0.5" />
            <span className="font-mono text-[11px] font-600 text-92">saif-ai</span>
          </div>
          <div className="flex items-center gap-2">
            {source && (
              <span className="rounded border border-white/10 px-2 py-0.5 text-[9px] font-mono text-40">
                {source === 'groq' ? 'Groq' : source === 'gemini' ? 'Gemini' : 'Offline'}
              </span>
            )}
            {rateLimited && (
              <span className="rounded border border-white/10 bg-[#3a1f0f]/40 px-2 py-0.5 text-[9px] font-mono text-[#ffb454]">
                rate limited
              </span>
            )}
            <button
              onClick={toggle}
              className="rounded p-1.5 text-64 hover:text-92 hover:bg-white/10 transition"
              aria-label="Close chat"
            >
              <X size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-base" ref={scrollRef}>
          {messages.length === 0 && (
            <div className="text-center py-10">
              <div className="mx-auto mb-3 rounded bg-white/5 px-4 py-2 text-[11px] font-mono text-40">
                Mode: {config.label}
              </div>
              <p className="text-64 text-sm font-mono leading-relaxed max-w-[24ch] mx-auto">
                Ask me about Saif&apos;s projects, experience, or skills — grounded in his verified
                data for the <span className="text-92 font-600">{config.label}</span> mode.
              </p>
            </div>
          )}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[85%] ${
                msg.role === 'user' ? 'ml-auto text-right' : 'mr-auto text-left'
              }`}
            >
              <div
                className={`inline-block rounded px-3 py-2 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-white/6 text-92 border border-white/10'
                    : msg.error
                    ? 'bg-[#3a1f0f]/40 border border-[#ffb454]/20 text-[#ffb454]'
                    : 'bg-white/4 text-92 border border-white/10'
                }`}
              >
                {renderMarkdown(msg.content)}
              </div>
              {msg.error && lastError && (
                <button
                  onClick={retryLast}
                  className="mt-1.5 rounded border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-mono text-40 hover:bg-white/8 transition"
                >
                  <RefreshCw size={12} className="mr-1 -mt-0.5" /> Retry
                </button>
              )}
            </div>
          ))}
          {sending && (
            <div className="flex gap-1.5 justify-center">
              {[1, 2, 3].map((d) => (
                <div
                  key={`pulse-${d}`}
                  className="w-1 h-1.5 rounded-full bg-64 animate-pulse"
                  style={{ animationDelay: `${d * 0.15}s` }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="rounded-b-xl bg-white/4 border-t border-white/10 p-3.5">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              disabled={sending}
              placeholder="Ask a question…"
              className="flex-1 rounded border border-white/10 bg-[#08080a]/60 px-3 py-2 text-sm text-92 placeholder-40 focus:outline-none focus:ring-1 focus:ring-white/30 disabled:opacity-60"
            />
            <Button
              disabled={sending || !input.trim()}
              onClick={() => handleSend()}
              className="px-4"
            >
              <Send size={16} className="-mt-0.5" />
            </Button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <button
                key={chip}
                onClick={() => sendChip(chip)}
                className="rounded border border-white/10 bg-white/3 px-2.5 py-1 text-[10px] font-mono text-40 hover:bg-white/6 hover:text-92 transition"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-[10px] font-mono text-40 text-right pr-4 pb-2">
          Answers grounded in Saif&apos;s verified data. Email for anything else.
        </p>
      </div>
    </>
  );
}
