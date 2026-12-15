export type ModeId = 'ai-ml' | 'dev' | 'support' | 'qa';
export type Mode = ModeId;

export interface ModeConfig {
  id: ModeId;
  label: string;
  path: string;
  accent: string;
  headline: string;
  summary: string;
  visual: 'rag' | 'topology' | 'support-flow';
  resume: string;
}

export const MODES: Record<ModeId, ModeConfig> = {
  'ai-ml': {
    id: 'ai-ml',
    label: 'AI / ML',
    path: '/',
    accent: '#7C8CFF',
    headline: "I build ML systems and ship them as APIs.",
    summary:
      "B.Tech AI '26. IEEE-published CNN research (81.12% on 23k+ UTKFace images). Built Despion AI, a multi-tenant RAG platform on FastAPI, pgvector, and Gemini.",
    visual: 'rag',
    resume: '/resume/ai',
  },
  dev: {
    id: 'dev',
    label: 'Python & Full-Stack',
    path: '/dev',
    accent: '#3DDC97',
    headline: 'I ship full-stack Python systems, end to end.',
    summary:
      'FastAPI backends, PostgreSQL, Docker, and deployments on Oracle Cloud, Vercel, and Render — including Despion AI and HealthBridge AI.',
    visual: 'topology',
    resume: '/resume/dev',
  },
  support: {
    id: 'support',
    label: 'Support & Solutions',
    path: '/support',
    accent: '#FFB454',
    headline: 'I debug live applications and explain them in plain English.',
    summary:
      'Running Despion AI and HealthBridge AI in production, translating backend and ML concepts for non-technical stakeholders.',
    visual: 'support-flow',
    resume: '/resume/support',
  },
  qa: {
    id: 'qa',
    label: 'QA & Testing',
    path: '/qa',
    accent: '#22D3EE',
    headline: 'I verify what ships — manually, automatically, and at the edge.',
    summary:
      'Manual testing, Playwright automation, API/RAG pipeline validation, edge-case debugging, and CI/CD quality gates. Shipping code that is verified, not just covered.',
    visual: 'support-flow',
    resume: '/resume/qa',
  },
};

export function modeForPath(pathname: string): ModeId {
  if (pathname === '/dev') return 'dev';
  if (pathname === '/support') return 'support';
  if (pathname === '/qa') return 'qa';
  return 'ai-ml';
}

export function modeConfigForAccent(mode: ModeId): string {
  return MODES[mode].accent;
}
