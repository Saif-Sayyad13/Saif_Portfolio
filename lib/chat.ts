import { type Mode, profile } from '@/data/profile';

// ---------------------------------------------------------------------------
// Rate limiting: sliding window, 20 requests per minute per IP.
// ---------------------------------------------------------------------------

const RATE_LIMIT_MAX = 20;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

const hits = new Map<string, number[]>();

export function registerHit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const list = (hits.get(ip) ?? []).filter((t) => t > windowStart);
  if (list.length >= RATE_LIMIT_MAX) {
    hits.set(ip, list);
    return false;
  }
  list.push(now);
  hits.set(ip, list);
  return true;
}

// ---------------------------------------------------------------------------
// System prompt: mode-aware, grounded in Saif's verified data only.
// ---------------------------------------------------------------------------

const MODE_GUIDANCE: Record<Mode, string> = {
  'ai-ml':
    'The visitor is in AI/ML mode. You can speak technically about ML systems, embeddings, vector databases, CNNs, and model evaluation.',
  dev:
    'The visitor is in Developer mode. Focus on architecture, backends (FastAPI), PostgreSQL, Docker, deployment (Oracle Cloud, Vercel, Render), and code-level decisions.',
  support:
    'The visitor is in Support & Solutions mode. Keep it in plain English, avoid jargon, and explain backend/ML concepts so a non-technical stakeholder can understand.',
  qa:
    'The visitor is in QA & Testing mode. Talk about manual testing, Playwright automation, API and RAG pipeline validation, edge cases, and CI/CD quality gates in practical, no-nonsense terms.',
};

export function systemPrompt(mode: Mode): string {
  const bio = profile.bio[mode];
  return [
    `You are Saif-AI, the portfolio assistant for Saif Sayyad — AI/ML engineer, full-stack developer, IEEE-published researcher (B.Tech AI '26).`,
    `Current mode: ${mode}. ${bio}`,
    MODE_GUIDANCE[mode],
    'Answer only from Saif\'s verified data: his experience, projects, skills, leadership, and the current mode.',
    'Be concise, helpful, and honest. If you do not know something, say so and offer to connect via email.',
    "Do not invent projects, links, metrics, or credentials. Do not claim capabilities Saif does not have.",
    `Reach Saif at ${profile.contact.email} or ${profile.contact.linkedin}.`,
  ].join('\n');
}

// ---------------------------------------------------------------------------
// Gemini API key resolution.
// Reads GEMINI_API_KEY (preferred), falling back to GOOGLE_GENERATIVE_AI_API_KEY.
// ---------------------------------------------------------------------------

export function resolveGeminiApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
}

export function useGeminiApiKey(): void {
  // Bridge GEMINI_API_KEY into the env var the @ai-sdk/google client reads.
  if (process.env.GEMINI_API_KEY && !process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    process.env.GOOGLE_GENERATIVE_AI_API_KEY = process.env.GEMINI_API_KEY;
  }
}

// ---------------------------------------------------------------------------
// Offline fallback: deterministic, mode-aware answers powered directly by
// data/profile.ts. Used when GEMINI_API_KEY is missing or rate-limited, so the
// chatbot always answers and never shows an error screen.
// ---------------------------------------------------------------------------

const PROJECTS_BY_ID: Record<string, { name: string; line: string }> = {
  'despion-ai': {
    name: 'Despion AI',
    line: 'a multi-tenant RAG platform on FastAPI, PostgreSQL + pgvector, and Google Gemini — upload documents, ask questions, get role-filtered answers with citations. Live on Oracle Cloud and Vercel.',
  },
  'healthbridge-ai': {
    name: 'HealthBridge AI',
    line: 'a symptom-analysis platform with a FastAPI backend, Streamlit frontend, and Groq (Llama 3.3 70B) reasoning — deployed on Render and Streamlit Cloud.',
  },
  'skin-tone-cnn': {
    name: 'Skin Tone Detection & Recommendation',
    line: 'IEEE-published computer vision research: a CNN classifying skin tone and recommending skincare, trained on 23,000+ UTKFace images across 5 classes, reaching 81.12% accuracy.',
  },
  'deepcolor': {
    name: 'DeepColor',
    line: 'live-deployed AI photo colorization for black-and-white photos.',
  },
  'event-loop-debugger': {
    name: 'JavaScript Event Loop Debugger',
    line: 'an interactive call-stack tracer visualizing the Call Stack, Web APIs, Microtask Queue, and Callback Queue in real time.',
  },
};

export function offlineReply(message: string, mode: Mode): string {
  const m = message.toLowerCase();

  // Project mentions.
  for (const [id, p] of Object.entries(PROJECTS_BY_ID)) {
    if (m.includes(id) || m.includes(p.name.toLowerCase())) {
      return `That's ${p.name} — ${p.line}`;
    }
  }

  if (m.includes('ieee') || m.includes('published') || m.includes('research')) {
    return "Saif's IEEE-published work is the Skin Tone Detection & Recommendation CNN — trained on 23,000+ UTKFace images across 5 skin-tone classes, reaching 81.12% accuracy.";
  }
  if (m.includes('contact') || m.includes('email') || m.includes('hire') || m.includes('reach')) {
    return `You can reach Saif at ${profile.contact.email}, or on LinkedIn at ${profile.contact.linkedin} and GitHub at ${profile.contact.github}.`;
  }
  if (m.includes('skill') || m.includes('stack') || m.includes('know')) {
    return 'Saif works with TensorFlow, OpenCV, Python, Google Gemini, Groq, FastAPI, PostgreSQL, Docker, Oracle Cloud, Vercel, and Render. He leads in AI/ML, with backend & infra as a strong second.';
  }
  if (m.includes('experience') || m.includes('intern') || m.includes('worked')) {
    return "Saif was a Data Analysis Intern at Extion Infotech (customer churn prediction, Jan–Jul 2026) and an AI & Deep Learning Research Intern at IIT Patna (CNN disaster prediction, May–Jul 2024).";
  }
  if (m.includes('available') || m.includes('status')) {
    return `${profile.statusBadge}.`;
  }

  const modeFallback: Record<Mode, string> = {
    'ai-ml': "I'm in AI/ML mode. Ask me about Despion AI (RAG), HealthBridge AI, or the IEEE-published skin-tone CNN.",
    dev: "I'm in Developer mode. Ask me about Saif's FastAPI backends, Docker deployments, or Oracle Cloud / Vercel / Render infrastructure.",
    support: "I'm in Support mode. Ask me in plain English about Despion AI, HealthBridge AI, or how to reach Saif.",
    qa: "I'm in QA mode. Ask me about Playwright automation, API/RAG pipeline validation, edge cases, or CI/CD quality gates.",
  };
  return modeFallback[mode];
}
