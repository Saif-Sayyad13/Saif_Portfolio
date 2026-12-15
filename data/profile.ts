export type Mode = 'ai-ml' | 'dev' | 'support';

export interface Contact {
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  cgpa?: string;
  period: string;
  highlights?: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  emphasizeIn: Mode[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  detail: string;
  status: 'Live' | 'Published';
  liveUrl?: string;
  repoUrl?: string;
  tech: string[];
  leadIn: Mode[];
  order: Record<Mode, number>;
  metrics?: Array<{ label: string; value: string }>;
  publication?: boolean;
}

export interface SkillGroup {
  area: string;
  skills: string[];
  emphasizeIn: Mode[];
}

export interface Leadership {
  role: string;
  org: string;
  period: string;
  detail: string;
}

export interface Profile {
  contact: Contact;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  leadership: Leadership[];
  statusBadge: string;
  bio: Record<Mode, string>;
}

export const profile: Profile = {
  contact: {
    name: 'Saif Sayyad',
    location: 'Pune, India',
    phone: '+91 7798692515',
    email: 'aaamansayyad.131@gmail.com',
    linkedin: 'https://linkedin.com/in/saifsayyad13',
    github: 'https://github.com/Saif-Sayyad13',
  },
  education: [
    {
      degree: 'B.Tech CSE (Artificial Intelligence)',
      institution: 'GH Raisoni College of Engineering & Management, Pune (SPPU)',
      location: 'Pune, India',
      cgpa: '7.65',
      period: '2022 – 2026',
      highlights: ['Graduating 2026'],
    },
    {
      degree: 'HSC',
      institution: 'Tukaram Kayande Higher Secondary School',
      location: 'Pune, India',
      period: '2022',
      highlights: ['85.67%'],
    },
    {
      degree: 'SSC',
      institution: 'Shakar Vidya Mandir School',
      location: 'Pune, India',
      period: '2020',
      highlights: ['81.40%'],
    },
  ],
  experience: [
    {
      role: 'Data Analysis Intern',
      company: 'Extion Infotech',
      location: 'Pune, India',
      period: 'Jan 2026 – Jul 2026',
      summary: 'Customer churn prediction using ML classification in Python.',
      bullets: [
        'Preprocessing, exploratory data analysis, feature engineering, and model evaluation for a customer churn prediction pipeline.',
        'End-to-end ML classification work in Python.',
      ],
      emphasizeIn: ['ai-ml', 'dev'],
    },
    {
      role: 'AI & Deep Learning Research Intern',
      company: 'IIT Patna',
      location: 'Patna, India',
      period: 'May 2024 – Jul 2024',
      summary: 'CNN-based disaster prediction pipelines on image datasets.',
      bullets: [
        'Image preprocessing and model evaluation for CNN-based disaster prediction.',
        'Deep learning research internship over image data.',
      ],
      emphasizeIn: ['ai-ml'],
    },
  ],
  projects: [
    {
      id: 'despion-ai',
      name: 'Despion AI',
      tagline: 'Enterprise knowledge assistant',
      description: 'Multi-tenant RAG platform: upload documents, ask questions, get role-filtered answers with citations.',
      detail: 'Built on FastAPI with PostgreSQL + pgvector, local sentence-transformer embeddings, and Google Gemini. Dockerized and deployed on Oracle Cloud and Vercel. Includes org management, role-based team invites, and a live admin dashboard tracking active users, uploads, and AI usage.',
      status: 'Live',
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'sentence-transformers', 'Google Gemini', 'Docker', 'Oracle Cloud', 'Vercel'],
      leadIn: ['ai-ml', 'dev', 'support'],
      order: { 'ai-ml': 1, dev: 1, support: 2 },
    },
    {
      id: 'healthbridge-ai',
      name: 'HealthBridge AI',
      tagline: 'Symptom analysis platform',
      description: 'Automated symptom-analysis platform that suggests possible conditions and next steps from user-reported symptoms.',
      detail: 'Python backend with FastAPI, a Streamlit frontend, and Groq (Llama 3.3 70B) for reasoning. Deployed on Render and Streamlit Cloud.',
      status: 'Live',
      tech: ['Python', 'FastAPI', 'Streamlit', 'Groq', 'Llama 3.3 70B', 'Render', 'Streamlit Cloud'],
      leadIn: ['dev', 'support', 'ai-ml'],
      order: { 'ai-ml': 3, dev: 2, support: 1 },
    },
    {
      id: 'skin-tone-cnn',
      name: 'Skin Tone Detection & Recommendation',
      tagline: 'IEEE-published computer vision research',
      description: 'CNN that classifies skin tone and recommends skincare, trained on 23,000+ UTKFace images across 5 skin-tone classes.',
      detail: 'TensorFlow and OpenCV pipeline with dropout, batch normalization, and hyperparameter tuning. Reached 81.12% accuracy across 5 skin-tone classes. Published in IEEE.',
      status: 'Published',
      tech: ['TensorFlow', 'OpenCV', 'Python', 'Jupyter', 'Google Colab'],
      leadIn: ['ai-ml'],
      order: { 'ai-ml': 2, dev: 3, support: 3 },
      metrics: [
        { label: 'Dataset', value: '23,000+ images' },
        { label: 'Classes', value: '5 skin-tone classes' },
        { label: 'Accuracy', value: '81.12%' },
      ],
      publication: true,
    },
  ],
  skills: [
    { area: 'AI / ML', skills: ['TensorFlow', 'OpenCV', 'Python', 'Google Gemini', 'Groq', 'Jupyter', 'Google Colab'], emphasizeIn: ['ai-ml'] },
    { area: 'Backend & Infra', skills: ['FastAPI', 'PostgreSQL', 'Docker', 'Oracle Cloud', 'Vercel', 'Render', 'Git/GitHub'], emphasizeIn: ['dev'] },
    { area: 'Diagnosis & Communication', skills: ['Python', 'SQL', 'Deployment monitoring', 'Technical writing', 'Stakeholder communication'], emphasizeIn: ['support'] },
    { area: 'Tools', skills: ['VS Code', 'Xcode', 'Git/GitHub', 'Tailwind CSS', 'HTML', 'CSS'], emphasizeIn: ['dev', 'support'] },
  ],
  leadership: [
    { role: 'Participant', org: 'Mood Indigo 2025, IIT Bombay', period: '2025', detail: 'Ranked #12 across Asia.' },
    { role: 'PR Head', org: 'AI Coding Club, GHRCEM', period: '2024 – 2026', detail: 'Public relations for the college AI coding club.' },
    { role: 'Finance & Sponsorship Head', org: 'E-Cell, GHRCEM', period: '2024 – 2026', detail: 'Sponsorship and finance for the entrepreneurship cell.' },
    { role: 'NSS Volunteer', org: 'National Service Scheme', period: '2022 – 2025', detail: 'Community service volunteering.' },
  ],
  statusBadge: 'AVAILABLE FOR HIRE · B.TECH AI 2026 · IEEE PUBLISHED',
  bio: {
    'ai-ml': "I build ML systems and ship them as APIs. B.Tech AI '26 graduate; IEEE-published CNN research; multi-tenant RAG on FastAPI, pgvector, and Gemini.",
    dev: 'I ship full-stack Python systems, end to end. FastAPI backends, PostgreSQL, Docker, and deployments on Oracle Cloud, Vercel, and Render — including Despion AI and HealthBridge AI.',
    support: 'I debug live applications and explain them in plain English. Running Despion AI and HealthBridge AI in production, translating backend and ML concepts for non-technical stakeholders.',
  },
};
