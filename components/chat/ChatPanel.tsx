'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUp, MessageCircle, RefreshCw, Trash2, X } from 'lucide-react';
import { useChatUI } from './ChatUIContext';
import { useMode } from '@/lib/mode-context';
import { type Mode } from '@/lib/mode-config';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  error?: boolean;
  streaming?: boolean;
}

const STARTER_PROMPTS: Record<Mode, string[]> = {
  'ai-ml': [
    'Walk me through Despion AI\'s RAG architecture',
    'Tell me about your IEEE-published skin-tone CNN paper',
    'What was the UTKFace accuracy?',
  ],
  dev: [
    'What is your full-stack tech stack?',
    'How is Despion AI deployed on Oracle Cloud and Vercel?',
    'Describe your FastAPI + pgvector setup',
  ],
  support: [
    'How can I hire Saif?',
    'What do you do, in plain English?',
    'How do I reach Saif by email?',
  ],
  qa: [
    'How do you test Despion AI\'s RAG pipeline?',
    'What automation testing do you run?',
    'How do you handle edge cases in production?',
  ],
};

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
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4" />
                    <path d="M4 5a2 2 0 0 1 2-2h11" />
                  </svg>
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
            <span className="text-92 leading-relaxed">
              {parts.map((part, j) => {
                if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
                  return (
                    <code key={j} className="mx-0.5 rounded bg-white/5 px-1 py-0.5 text-[11px] font-mono text-zinc-200">
                      {part.slice(1, -1)}
                    </code>
                  );
                }
                if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
                  return (
                    <strong key={j} className="text-92 font-700">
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
  const { isOpen, setIsOpen } = useChatUI();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chips = STARTER_PROMPTS[mode];

  // Global keyboard shortcuts: Cmd/Ctrl+K to toggle, Esc to close.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (isOpen && e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // Lock background page scroll while the drawer is open; restore on close/unmount.
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Auto-scroll to the newest message on every new message and every streaming chunk.
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isOpen]);

  const clearChat = () => {
    setMessages([]);
    setLastError(null);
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
      setLastError(null);
      inputRef.current?.focus();

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ message: value, mode }),
        });

        if (!res.ok) throw new Error(`server responded ${res.status}`);

        const ct = res.headers.get('content-type') ?? '';

        if (ct.startsWith('text/')) {
          // Streamed Gemini response (text/plain).
          const reader = res.body?.getReader();
          if (!reader) throw new Error('no stream');
          const decoder = new TextDecoder();
          let acc = '';
          const id = crypto.randomUUID();
          setMessages((prev) => [...prev, { role: 'assistant', content: '', id, streaming: true }]);
          try {
            while (true) {
              const { done, value: chunk } = await reader.read();
              if (done) break;
              acc += decoder.decode(chunk, { stream: true });
              setMessages((prev) =>
                prev.map((m) => (m.id === id ? { ...m, content: acc } : m)),
              );
            }
            setMessages((prev) =>
              prev.map((m) => (m.id === id ? { ...m, streaming: false } : m)),
            );
          } finally {
            reader.releaseLock();
          }
        } else {
          let reply: string | undefined;
          let error: string | undefined;
          try {
            const json = await res.json();
            reply = json.reply;
            error = json.error;
          } catch {
            // ignore malformed JSON
          }
          if (!reply) throw new Error(error || 'empty reply');
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: reply, id: crypto.randomUUID() },
          ]);
        }
      } catch {
        const errMsg = "I'm having trouble connecting right now. You can reach me by email or LinkedIn instead.";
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

  const typingDots = (
    <span className="flex items-end gap-1.5">
      {[1, 2, 3].map((d) => (
        <div
          key={`dot-${d}`}
          className="w-1 h-1.5 rounded-full bg-zinc-400 animate-pulse"
          style={{ animationDelay: `${d * 0.15}s` }}
        />
      ))}
    </span>
  );

  // Closed state: small dark toggle button rendered in place (Hero action row).
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="rounded border border-white/10 bg-[#121215] px-5 py-2.5 text-base font-mono text-zinc-100 hover:bg-white/10 transition flex items-center gap-2"
        aria-label="Open Saif-AI chat"
        title="Talk to Saif-AI (⌘K)"
      >
        <MessageCircle size={16} className="-mt-0.5" />
        Talk to Saif-AI
      </button>
    );
  }

  // Open state: right-side slide-over drawer portaled to document.body at z-[9999].
  const drawer = (
    <>
      {/* Opaque backdrop over the rest of the page — zero background bleed. */}
      <div
        className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <div
        className="fixed top-0 right-0 h-dvh w-full sm:w-[440px] flex flex-col overflow-hidden bg-[#09090B] z-[9999]"
      >
        <header className="shrink-0 flex items-center justify-between gap-2 px-5 py-4 border-b border-white/10 bg-[#09090B]/80 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="h-2 w-2 rounded-full bg-[#3DDC97] animate-pulse" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-mono text-[11px] font-600 text-zinc-100">saif-ai</span>
              <span className="text-[10px] font-mono text-40">online</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded border border-white/10 bg-[#0A0A0B] px-2.5 py-0.5 text-[10px] font-mono text-zinc-400">
              {config.label}
            </span>
            <button
              onClick={clearChat}
              className="rounded p-1.5 text-40 hover:text-zinc-100 hover:bg-white/5 transition"
              aria-label="Clear chat"
            >
              <Trash2 size={16} strokeWidth={2} />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded p-1.5 text-40 hover:text-zinc-100 hover:bg-white/5 transition"
              aria-label="Close chat"
            >
              <X size={16} strokeWidth={2.5} />
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 space-y-4 bg-[#09090B]">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="mx-auto mb-4 rounded border border-white/10 bg-[#0A0A0B] px-4 py-2 text-[10px] font-mono text-40 uppercase tracking-wider">
                {config.label} mode
              </div>
              <p className="text-40 text-sm font-mono leading-relaxed max-w-[32ch] mx-auto">
                Ask me about Saif&apos;s projects, experience, or skills — grounded in his verified
                data for <span className="text-zinc-200 font-600">{config.label}</span> mode.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {chips.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => sendChip(chip)}
                    className="rounded border border-white/15 bg-[#0A0A0B] px-3.5 py-1.5 text-[11px] font-mono text-zinc-300 hover:bg-white/10 hover:text-zinc-100 transition"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[85%] ${msg.role === 'user' ? 'ml-auto text-right' : 'mr-auto text-left'}`}
            >
              <div
                className={`inline-block rounded-lg px-4 py-3 text-sm leading-relaxed border ${
                  msg.role === 'user'
                    ? 'bg-[#141416] border-white/15 text-zinc-100'
                    : msg.error
                      ? 'bg-[#3a1f0f]/40 border-[#ffb454]/20 text-[#ffb454]'
                      : 'bg-[#121215] border-white/10 text-zinc-100'
                }`}
              >
                {msg.streaming ? (
                  <div className="flex items-end gap-1.5">
                    <span className="text-zinc-300">{msg.content}</span>
                    {typingDots}
                  </div>
                ) : (
                  renderMarkdown(msg.content)
                )}
              </div>
              {msg.error && lastError && (
                <button
                  onClick={retryLast}
                  className="mt-1.5 rounded border border-white/10 bg-[#121215] px-2.5 py-1 text-[10px] font-mono text-zinc-400 hover:bg-white/10 hover:text-zinc-100 transition"
                >
                  <RefreshCw size={12} className="mr-1 -mt-0.5" /> Retry
                </button>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
          {sending && !messages.some((m) => m.streaming) && (
            <div className="flex justify-center mb-2">{typingDots}</div>
          )}
        </div>

        <div className="shrink-0 border-t border-white/10 p-4">
          <div className="border border-white/15 rounded-xl p-1 flex items-center gap-2 bg-[#121215]">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              disabled={sending}
              placeholder="Ask a question…"
              className="flex-1 bg-transparent border-none resize-none outline-none text-zinc-100 placeholder:text-zinc-500 text-sm font-mono min-h-[20px] max-h-[64px] overflow-hidden"
            />
            <button
              disabled={sending || !input.trim()}
              onClick={() => handleSend()}
              className="bg-white text-[#09090B] rounded-lg p-1.5 flex items-center justify-center hover:bg-white/90 transition disabled:opacity-40 disabled:pointer-events-none"
              aria-label="Send message"
            >
              <ArrowUp size={16} strokeWidth={2.5} />
            </button>
          </div>
          <p className="mt-3 text-[10px] font-mono text-40 text-right pr-2">
            Answers grounded in Saif&apos;s verified data. Email for anything else.
          </p>
        </div>
      </div>
    </>
  );

  return typeof document !== 'undefined' ? createPortal(drawer, document.body) : null;
}
