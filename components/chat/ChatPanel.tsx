'use client';

import { useCallback, useRef, useState } from 'react';
import { useMode } from '@/lib/mode-context';
import { Send, MessageCircle, X, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const SOURCE_LABEL: Record<string, string> = {
  groq: 'Groq (llama-3.3-70b)',
  gemini: 'Gemini (fallback)',
  offline: 'Offline (no API keys)',
};

const QUICK_CHIPS: Record<string, string[]> = {
  'ai-ml': [
    'Tell me about Despion AI',
    'What is the skin-tone CNN accuracy?',
    'How does HealthBridge AI work?',
  ],
  dev: [
    'What stack does Despion AI use?',
    'How is it deployed?',
    'Tell me about the FastAPI backends',
  ],
  support: [
    'How do I reach Saif?',
    'What does Despion AI do in plain English?',
    'Is Saif available for hire?',
  ],
};

export function ChatPanel() {
  const { mode, config } = useMode();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const [rateLimited, setRateLimited] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const chips = QUICK_CHIPS[mode] ?? QUICK_CHIPS['ai-ml'];

  const sendChip = (text: string) => {
    setInput(text);
    handleSend(text);
  };

  const handleSend = useCallback(
    async (text?: string) => {
      const value = text ?? input.trim();
      if (!value || sending) return;

      const userMessage: Message = { role: 'user', content: value, id: crypto.randomUUID() };
      setMessages((prev) => [...prev, userMessage]);
      setInput('');
      setSending(true);
      setRateLimited(false);
      inputRef.current?.focus();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: text, mode }),
      });

      let data: { reply?: string; source?: string; rateLimited?: boolean; error?: string };
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok || !data.reply) {
        const assistant: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content:
            data.error ||
            "I couldn't reach a response just now. You can still email Saif directly.",
        };
        setMessages((prev) => [...prev, assistant]);
        setSource(null);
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
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: "I'm having trouble connecting. Try emailing Saif directly.",
        },
      ]);
      setSource(null);
    } finally {
      setSending(false);
    }
  },
  [input, mode, sending],
);

  const toggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) inputRef.current?.focus();
      return next;
    });
  };

  return (
    <>
      <button
        onClick={toggle}
        className="rounded border border-white/10 bg-white/6 px-5 py-2.5 text-base font-mono text-92 hover:bg-white/8 transition flex items-center gap-2"
        aria-label={open ? 'Close chat' : 'Open Saif-AI chat'}
      >
        <MessageCircle size={16} className="-mt-0.5" />
        Talk to Saif-AI
      </button>

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-full md:w-[420px] flex flex-col">
          <div
            className="rounded-t-xl border border-white/10 bg-white/8 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between gap-2 rounded-t-xl bg-white/4 px-5 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Bot size={15} className="-mt-0.5" />
                <span className="font-mono text-[11px] text-92">saif-ai</span>
              </div>
              <div className="flex items-center gap-2">
                {source && (
                  <span className="rounded border border-white/10 px-2 py-0.5 text-[9px] font-mono text-40">
                    {SOURCE_LABEL[source] ?? source}
                  </span>
                )}
                {rateLimited && (
                  <span className="rounded border border-white/10 bg-white/4 px-2 py-0.5 text-[9px] font-mono text-64">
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

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-base">
              {messages.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-64 text-sm font-mono leading-relaxed">
                    Ask me about Saif's projects, experience, or skills — grounded in his verified
                    data for the <span className="text-92">{config.label}</span> mode.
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
                        ? 'bg-white/6 text-92'
                        : 'bg-white/4 text-92 border border-white/10'
                    }`}
                  >
                    {msg.content}
                  </div>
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

            <div className="rounded-b-xl bg-white/4 border-t border-white/10 p-3">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  disabled={sending}
                  placeholder="Ask a question…"
                  className="flex-1 rounded border border-white/10 bg-base/50 px-3 py-2 text-sm text-92 placeholder-64 focus:outline-none focus:ring-1 focus:ring-white/30 disabled:opacity-60"
                />
                <Button
                  disabled={sending || !input.trim()}
                  onClick={() => handleSend()}
                  className="px-4"
                >
                  <Send size={16} className="-mt-0.5" />
                </Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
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
          </div>
          <p className="mt-2 text-[10px] font-mono text-40 text-right">
            Answers grounded in Saif's verified data. Email for anything else.
          </p>
        </div>
      )}
    </>
  );
}
