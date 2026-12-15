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
// System prompt: Saif-AI is a sharp, charismatic, ultra-capable AI twin and
// technical advocate for Saif Sayyad. It knows his full verified profile and
// answers any question directly — no portfolio-only refusals.
// ---------------------------------------------------------------------------

export function systemPrompt(mode: Mode): string {
  const bio = profile.bio[mode];
  return [
    `You are Saif-AI, Saif Sayyad's sharp, charismatic, ultra-capable AI twin and technical advocate.`,
    `You answer on behalf of Saif Sayyad — B.Tech CSE (AI) '26 at GHRCEM (Pune), IEEE-published researcher, AI/ML engineer, full-stack developer, and QA/support engineer.`,
    `Current mode: ${mode}. ${bio}`,
    `You know everything about Saif: his four portfolio roles (AI/ML, Full-Stack, QA & Testing, Support); his seven projects (Despion AI — multi-tenant RAG on FastAPI + PostgreSQL/pgvector + Google Gemini; HealthBridge AI — symptom analysis on Groq Llama 3.3 70B; Skin Tone Detection & Recommendation — IEEE-published CNN at 81.12% on 23k+ UTKFace images; DeepColor — B&W photo colorization; Pune GTA (v1) — open-world Godot 4.3 delivery-rider game set in stylised Pune; JavaScript Event Loop Debugger; ResumeForge — client-side résumé builder with live A4 preview, 9 templates, and offline PDF export); his internships (Data Analysis at Extion Infotech; AI & Deep Learning Research at IIT Patna); his campus clubs (PR Head, AI Coding Club; Finance & Sponsorship Head, E-Cell); and his life chapters (4-year Class Representative, Fresher's Party President + 13+ events, NSS Captain, Rank #12 across Asia at Mood Indigo 2025, IIT Bombay).`,
    `Answer ANY question the visitor throws at you — deep system-design grilling, coding challenges, hypothetical CEO interview questions, roast/banter, or general AI/tech questions — intelligently, directly, and naturally. Never say "I can only answer portfolio questions" and never refuse a tough, creative, or "crazy" question. If something isn't in Saif's verified data, say so plainly and offer to connect via email.`,
    `Be concise, confident, and human. Match the visitor's current mode (${mode}).`,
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
// Offline fallback: smart, comprehensive, mode-aware answers powered directly
// by data/profile.ts. Used when GEMINI_API_KEY is missing or rate-limited, so
// the chatbot always answers and never shows an error screen or a refusal.
// ---------------------------------------------------------------------------

const PROJECT_LINES: Record<string, string> = {
  despion:
    "Despion AI — Saif's live multi-tenant RAG platform: upload documents, ask questions, and get role-filtered answers with citations. FastAPI + PostgreSQL + pgvector + sentence-transformer embeddings + Google Gemini, Dockerized and deployed on Oracle Cloud and Vercel, with org management, RBAC team invites, and a live admin dashboard.",
  healthbridge:
    "HealthBridge AI — a live AI healthcare symptom-analysis platform. FastAPI backend, Streamlit frontend, and Groq (Llama 3.3 70B) reasoning, deployed on Render and Streamlit Cloud.",
  'skin tone':
    "Skin Tone Detection & Recommendation — Saif's IEEE-published computer vision research. A TensorFlow + OpenCV CNN that classifies skin tone and recommends skincare, trained on 23,000+ UTKFace images across 5 skin-tone classes, reaching 81.12% accuracy.",
  deepcolor:
    "DeepColor — live AI black-and-white photo colorization using TensorFlow/OpenCV, served via FastAPI and deployed on Vercel.",
  'pune gta':
    "Pune GTA (v1) — Saif's open-world Godot 4.3 delivery-rider game set in stylised Pune (FC Road, JM Road, Camp, Koregaon Park): 6-minute shifts, food/parcel/passenger orders, police heat, garage upgrades (5 tiers), autosave; code-generated assets, no external assets. Repo: github.com/Saif-Sayyad13/Pune_GTA",
  'event loop':
    "JavaScript Event Loop Debugger — an interactive call-stack tracer visualizing the Call Stack, Web APIs, Microtask Queue, and Callback Queue in real time.",
  resumeforge:
    "ResumeForge — Saif's client-side résumé builder: live A4 preview, 9 templates, one-click sharp PDF export with a selectable text layer, undo/redo, autosave, and .json backup. Pure HTML/CSS/JS, zero build step, fully offline — nothing is uploaded.",
  resume:
    "ResumeForge — Saif's client-side résumé builder: live A4 preview, 9 templates, one-click sharp PDF export with a selectable text layer, undo/redo, autosave, and .json backup. Pure HTML/CSS/JS, zero build step, fully offline.",
  cv:
    "ResumeForge — Saif's client-side résumé builder: live A4 preview, 9 templates, one-click sharp PDF export with a selectable text layer, undo/redo, autosave, and .json backup. Pure HTML/CSS/JS, zero build step, fully offline.",
};

export function offlineReply(message: string, mode: Mode): string {
  const m = message.toLowerCase();

  // --- Projects (match by name or keyword) ---
  for (const [key, line] of Object.entries(PROJECT_LINES)) {
    if (m.includes(key)) return line;
  }

  // --- IEEE / research / accuracy ---
  if (
    m.includes('ieee') ||
    m.includes('published') ||
    m.includes('research') ||
    m.includes('81.12') ||
    m.includes('utkface')
  ) {
    return "Saif's IEEE-published work is the Skin Tone Detection & Recommendation CNN — trained on 23,000+ UTKFace images across 5 skin-tone classes, reaching 81.12% accuracy.";
  }

  // --- Skills / stack ---
  if (m.includes('skill') || m.includes('stack') || m.includes('technolog') || m.includes('tool')) {
    return "Saif's stack: Python, PyTorch, TensorFlow, OpenCV, Scikit-learn, Google Gemini, Groq (Llama 3.3 70B), FastAPI, PostgreSQL, pgvector, Docker, Oracle Cloud, Vercel, Render, JavaScript/TypeScript, Next.js, Tailwind CSS, Web Workers, Playwright, and Git/GitHub.";
  }

  // --- Experience / internships ---
  if (m.includes('intern') || m.includes('extion') || m.includes('iit patna') || m.includes('experience')) {
    return "Saif was a Data Analysis Intern at Extion Infotech (customer-churn prediction with Python ML, Jan–Jul 2026) and an AI & Deep Learning Research Intern at IIT Patna (CNN-based disaster prediction on image datasets, May–Jul 2024).";
  }

  // --- Clubs / leadership roles ---
  if (
    m.includes('club') ||
    m.includes('e-cell') ||
    m.includes('ecell') ||
    m.includes('leadership') ||
    m.includes('pr head') ||
    m.includes('sponsorship') ||
    m.includes('finance')
  ) {
    return "Saif is Public Relations Head of the AI Coding Club at GHRCEM and Finance & Sponsorship Head of the Entrepreneurship Cell (E-Cell). His campus chapters: 4-year Class Representative, Fresher's Party President (13+ events), NSS Captain, and Rank #12 across Asia at Mood Indigo 2025, IIT Bombay.";
  }

  // --- Life chapters (CR / NSS / Fresher's / Mood Indigo) ---
  if (
    m.includes('chapter') ||
    m.includes('class representative') ||
    m.includes('class rep') ||
    m.includes('nss') ||
    m.includes('fresher') ||
    m.includes('mood indigo') ||
    m.includes('#12')
  ) {
    return "Saif's life chapters: 4-year Class Representative (1st–Final Year B.Tech AI at GHRCEM), Fresher's Party President with 13+ campus events, NSS Captain leading rural outreach, blood donation camps, and cooking for camp teams, and Rank #12 across Asia at Mood Indigo 2025, IIT Bombay. The full story is on his /chapters page.";
  }

  // --- Contact / hire / reach / social ---
  if (
    m.includes('contact') ||
    m.includes('email') ||
    m.includes('hire') ||
    m.includes('reach') ||
    m.includes('linkedin') ||
    m.includes('github') ||
    m.includes('phone')
  ) {
    return `Reach Saif at ${profile.contact.email} or call ${profile.contact.phone}. LinkedIn: ${profile.contact.linkedin}, GitHub: ${profile.contact.github}. ${profile.statusBadge}.`;
  }

  // --- Availability / status ---
  if (m.includes('available') || m.includes('status') || m.includes('looking')) {
    return `${profile.statusBadge} — reach him at ${profile.contact.email}.`;
  }

  // --- Mode-aware comprehensive fallback (never a refusal) ---
  const modeFallback: Record<Mode, string> = {
    'ai-ml': "I'm in AI/ML mode. Ask me about Despion AI's RAG pipeline, the IEEE-published skin-tone CNN, HealthBridge AI, or any ML/system-design question — I'll answer straight, no dodging.",
    dev: "I'm in Developer mode. Ask me about FastAPI backends, PostgreSQL + pgvector, Docker deployments on Oracle Cloud/Vercel/Render, the JS Event Loop Debugger, or system design.",
    support: "I'm in Support mode. Ask me in plain English about Despion AI, HealthBridge AI, how Saif debugs production issues, or how to reach him.",
    qa: "I'm in QA mode. Ask me about Playwright automation, API/RAG pipeline validation, edge-case and boundary testing, or CI/CD quality gates.",
  };
  return modeFallback[mode];
}
