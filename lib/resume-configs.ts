import { type Mode } from '@/data/profile';

export interface ResumeJob {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
}

export interface ResumeProject {
  name: string;
  status: string;
  tech: string[];
  description: string;
  metrics?: Array<{ label: string; value: string }>;
  publication?: boolean;
  framing: string; // role-specific one-line framing
}

export interface ResumeConfig {
  mode: Mode;
  label: string;
  headline: string;
  summary: string;
  skills: string[];
  experience: ResumeJob[];
  projects: ResumeProject[];
  education: Array<{
    degree: string;
    institution: string;
    location: string;
    period: string;
    cgpa?: string;
    highlights?: string[];
  }>;
  leadership: Array<{
    role: string;
    org: string;
    period: string;
    detail: string;
  }>;
}

/* ------------------------------------------------------------------ */
/*  AI / ML Engineer — /resume/ai                                     */
/*  Role-locked: production RAG, LLM inference, Computer Vision only. */
/* ------------------------------------------------------------------ */
const AI_ML: ResumeConfig = {
  mode: 'ai-ml',
  label: 'AI / ML Engineer',
  headline:
    'AI / ML Engineer — Production RAG Systems, LLM Inference & Computer Vision',
  summary:
    'B.Tech AI ’26 graduate and IEEE-published researcher building production ML systems shipped as APIs. '
    + 'Specialized in Retrieval-Augmented Generation (RAG) on FastAPI + pgvector + Google Gemini, LLM healthcare '
    + 'inference with Groq Llama 3.3 70B, and Computer Vision (81.12% CNN on 23k+ UTKFace images). '
    + 'Experience spans deep learning research at IIT Patna and customer-churn ML at Extion Infotech.',
  skills: [
    'Python',
    'PyTorch',
    'TensorFlow',
    'CNN',
    'OpenCV',
    'Scikit-learn',
    'Generative AI & LLMs (Google Gemini, Groq Llama 3.3 70B)',
    'RAG Pipelines',
    'Vector Search (pgvector)',
    'Sentence-Transformer Embeddings',
    'Prompt Engineering',
    'Feature Engineering',
    'EDA',
    'FastAPI',
    'PostgreSQL',
    'Docker',
  ],
  experience: [
    {
      role: 'Data Analysis Intern',
      company: 'Extion Infotech',
      location: 'Pune, Maharashtra',
      period: 'Jan 2026 – Jul 2026',
      summary:
        'Customer Churn Prediction using ML — EDA, feature engineering, and classification models in Python.',
      bullets: [
        'Built an end-to-end customer churn prediction pipeline: preprocessing, exploratory data analysis (EDA), feature engineering, and model evaluation.',
        'Trained and compared Python classification models to predict churn risk and key churn drivers.',
        'Validated model outputs with edge-case checks before stakeholder handoff.',
      ],
    },
    {
      role: 'AI & Deep Learning Research Intern',
      company: 'IIT Patna',
      location: 'Patna, Bihar',
      period: 'May 2024 – Jul 2024',
      summary:
        'CNN-based disaster prediction using image datasets — preprocessing, training, and model evaluation.',
      bullets: [
        'Preprocessed and evaluated image datasets for a CNN-based disaster prediction pipeline.',
        'Conducted deep learning research focused on computer vision and model reliability over image data.',
      ],
    },
  ],
  projects: [
    {
      name: 'Despion AI',
      status: 'Live',
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'Google Gemini', 'sentence-transformers', 'Docker'],
      description:
        'Multi-tenant RAG platform: upload documents, ask questions, get role-filtered answers with citations.',
      framing: 'Production RAG system with vector search, embeddings, and LLM inference.',
      metrics: [
        { label: 'Vector store', value: 'PostgreSQL + pgvector' },
        { label: 'LLM', value: 'Google Gemini' },
        { label: 'Embeddings', value: 'Sentence-transformers' },
      ],
    },
    {
      name: 'HealthBridge AI',
      status: 'Live',
      tech: ['Python', 'FastAPI', 'Streamlit', 'Groq', 'Llama 3.3 70B'],
      description:
        'Automated symptom analysis suggesting possible conditions and next steps from user-reported symptoms.',
      framing: 'LLM healthcare inference on Groq Llama 3.3 70B with a FastAPI backend and Streamlit UI.',
    },
    {
      name: 'Skin Tone Detection & Recommendation',
      status: 'Published',
      tech: ['TensorFlow', 'OpenCV', 'Python'],
      description:
        'CNN classifying skin tone and recommending skincare, trained on 23,000+ UTKFace images across 5 classes.',
      framing: 'IEEE-published Computer Vision — 81.12% accuracy CNN on 23k+ UTKFace images.',
      publication: true,
      metrics: [
        { label: 'Dataset', value: '23,000+ images' },
        { label: 'Classes', value: '5 skin-tone classes' },
        { label: 'Accuracy', value: '81.12%' },
      ],
    },
    {
      name: 'DeepColor',
      status: 'Live',
      tech: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI'],
      description: 'AI-powered colorization of black-and-white photos, live as a web deployment.',
      framing: 'Deep-learning photo colorization model deployed as a live web application.',
    },
  ],
  education: [
    {
      degree: 'B.Tech CSE (Artificial Intelligence)',
      institution: 'GH Raisoni College of Engineering & Management (GHRCEM), Pune (SPPU)',
      location: 'Pune, Maharashtra',
      cgpa: '7.6',
      period: '2022 – 2026',
      highlights: ['Graduating 2026'],
    },
    {
      degree: 'HSC (12th)',
      institution: 'Tukaram Kayande Higher Secondary School',
      location: 'Pune, Maharashtra',
      period: '2022',
      highlights: ['85.67%'],
    },
    {
      degree: 'SSC (10th)',
      institution: 'Shakar Vidya Mandir School',
      location: 'Pune, Maharashtra',
      period: '2020',
      highlights: ['81.40%'],
    },
  ],
  leadership: [
    {
      role: 'Rank #12 across Asia',
      org: 'Mood Indigo 2025, IIT Bombay',
      period: '2025',
      detail: 'Top competitive rank across Asia at IIT Bombay’s national college festival.',
    },
    {
      role: 'Public Relations Head',
      org: 'AI Coding Club, GHRCEM',
      period: 'College tenure',
      detail: 'Community and external communications for the campus coding club.',
    },
    {
      role: 'Finance & Sponsorship Head',
      org: 'Entrepreneurship Cell (E-Cell), GHRCEM',
      period: 'College tenure',
      detail: 'Budgets and sponsor relations for the entrepreneurship cell.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Python & Full-Stack Developer — /resume/dev                       */
/*  Role-locked: backend architecture, APIs, deployment only.         */
/* ------------------------------------------------------------------ */
const DEV: ResumeConfig = {
  mode: 'dev',
  label: 'Python & Full-Stack Developer',
  headline: 'Python & Full-Stack Developer — Backend Architecture & Cloud Deployment',
  summary:
    'Full-stack developer shipping Python systems end to end — FastAPI backends, PostgreSQL databases, Docker '
    + 'containers, and deployments on Oracle Cloud, Vercel, and Render. Built multi-tenant RBAC systems with '
    + 'admin dashboards (Despion AI) and real-time browser runtime tooling (JavaScript Event Loop Debugger).',
  skills: [
    'Python',
    'JavaScript (ES6+)',
    'TypeScript',
    'SQL',
    'FastAPI',
    'REST APIs',
    'Next.js / React',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Streamlit',
    'PostgreSQL',
    'pgvector',
    'Web Workers',
    'DOM APIs',
    'Docker',
    'Git/GitHub',
    'Oracle Cloud',
    'Vercel',
    'Render',
  ],
  experience: [
    {
      role: 'Data Analysis Intern',
      company: 'Extion Infotech',
      location: 'Pune, Maharashtra',
      period: 'Jan 2026 – Jul 2026',
      summary: 'Customer Churn Prediction using ML — Python EDA, feature engineering, and classification.',
      bullets: [
        'Engineered a customer churn prediction pipeline in Python: data cleaning, EDA, feature engineering, and model evaluation.',
        'Delivered reproducible preprocessing and feature code used for downstream classification models.',
      ],
    },
    {
      role: 'AI & Deep Learning Research Intern',
      company: 'IIT Patna',
      location: 'Patna, Bihar',
      period: 'May 2024 – Jul 2024',
      summary: 'CNN-based disaster prediction on image datasets — preprocessing, training, model evaluation.',
      bullets: [
        'Built image-preprocessing and model-evaluation tooling for a CNN disaster-prediction pipeline.',
        'Worked with large image datasets and training/infrastructure code in a research setting.',
      ],
    },
  ],
  projects: [
    {
      name: 'Despion AI',
      status: 'Live',
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'Google Gemini', 'Docker', 'Oracle Cloud', 'Vercel'],
      description:
        'Multi-tenant RAG platform: upload documents, ask questions, get role-filtered answers with citations.',
      framing: 'Multi-tenant backend with RBAC, org management, invites, and a live admin dashboard.',
      metrics: [
        { label: 'Tenancy', value: 'Multi-tenant' },
        { label: 'Auth', value: 'RBAC + team invites' },
        { label: 'Deploy', value: 'Oracle Cloud + Vercel' },
      ],
    },
    {
      name: 'JavaScript Event Loop Debugger',
      status: 'Live',
      tech: ['JavaScript (ES6+)', 'Web Workers', 'HTML5', 'CSS3'],
      description:
        'Interactive call-stack tracer visualizing the Call Stack, Web APIs, Microtask Queue, and Callback Queue.',
      framing: 'Real-time browser runtime visualizer built with ES6+, Web Workers, and DOM APIs.',
    },
    {
      name: 'HealthBridge AI',
      status: 'Live',
      tech: ['Python', 'FastAPI', 'Streamlit', 'Groq', 'Render', 'Streamlit Cloud'],
      description:
        'Automated symptom-analysis platform suggesting possible conditions and next steps.',
      framing: 'Full-stack Python health platform: FastAPI backend, Streamlit frontend, deployed on Render.',
    },
    {
      name: 'DeepColor',
      status: 'Live',
      tech: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI', 'Vercel'],
      description: 'AI-powered colorization of black-and-white photos, live as a web deployment.',
      framing: 'FastAPI-served deep-learning model deployed on Vercel.',
    },
  ],
  education: AI_ML.education,
  leadership: [
    {
      role: 'Rank #12 across Asia',
      org: 'Mood Indigo 2025, IIT Bombay',
      period: '2025',
      detail: 'Top competitive rank across Asia at IIT Bombay’s national college festival.',
    },
    {
      role: 'Public Relations Head',
      org: 'AI Coding Club, GHRCEM',
      period: 'College tenure',
      detail: 'Community and external communications for the campus coding club.',
    },
    {
      role: 'Finance & Sponsorship Head',
      org: 'Entrepreneurship Cell (E-Cell), GHRCEM',
      period: 'College tenure',
      detail: 'Budgets and sponsor relations for the entrepreneurship cell.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  QA & Automation Testing Analyst — /resume/qa                      */
/*  Role-locked: testing, validation, edge cases, reliability only.   */
/* ------------------------------------------------------------------ */
const QA: ResumeConfig = {
  mode: 'qa',
  label: 'QA & Automation Testing Analyst',
  headline: 'QA & Automation Testing Analyst — Reliability, Validation & Edge-Case Quality',
  summary:
    'QA analyst verifying what ships — manually and with automation. End-to-end (Playwright) testing, API and RAG '
    + 'pipeline validation, edge-case and boundary analysis, LLM/retrieval evaluation, bug triage and root-cause '
    + 'analysis, and CI/CD quality gates. Production QA for Despion AI and HealthBridge AI.',
  skills: [
    'Manual Testing',
    'Automation Testing',
    'Functional & Regression Testing',
    'Integration & End-to-End (E2E) Testing',
    'API Testing & Validation',
    'Edge-Case & Boundary Analysis',
    'LLM/RAG Hallucination & Retrieval Evaluation',
    'Bug Triage & Root-Cause Analysis (RCA)',
    'Test Case Design',
    'SDLC/STLC',
    'Python Test Scripting',
    'SQL Data Verification',
    'Git/GitHub CI Checks',
  ],
  experience: [
    {
      role: 'Data Analysis Intern',
      company: 'Extion Infotech',
      location: 'Pune, Maharashtra',
      period: 'Jan 2026 – Jul 2026',
      summary:
        'Customer Churn Prediction using ML — validated preprocessing, feature engineering, and classification outputs.',
      bullets: [
        'Designed and executed edge-case and boundary-value validation for the churn prediction pipeline.',
        'Verified preprocessing and feature-engineering outputs before model training and stakeholder handoff.',
        'Tracked regressions and confirmed model stability across data slices.',
      ],
    },
    {
      role: 'AI & Deep Learning Research Intern',
      company: 'IIT Patna',
      location: 'Patna, Bihar',
      period: 'May 2024 – Jul 2024',
      summary:
        'CNN-based disaster prediction — validated image preprocessing, training, and model evaluation.',
      bullets: [
        'Validated image-preprocessing steps and dataset quality for a CNN disaster-prediction pipeline.',
        'Performed model-evaluation checks and reported accuracy/reliability gaps to the research lead.',
      ],
    },
  ],
  projects: [
    {
      name: 'Despion AI',
      status: 'Live',
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'Google Gemini', 'Docker'],
      description:
        'Multi-tenant RAG platform: upload documents, ask questions, get role-filtered answers with citations.',
      framing: 'QA-validated RAG pipeline: retrieval accuracy, citation correctness, and role-based access testing.',
      metrics: [
        { label: 'Validation', value: 'RAG + role-based access' },
        { label: 'Deploy', value: 'Dockerized' },
      ],
    },
    {
      name: 'HealthBridge AI',
      status: 'Live',
      tech: ['Python', 'FastAPI', 'Streamlit', 'Groq', 'Llama 3.3 70B'],
      description:
        'Automated symptom analysis suggesting possible conditions and next steps from user-reported symptoms.',
      framing: 'Production QA for LLM healthcare inference: symptom-analysis accuracy and fault tolerance.',
    },
    {
      name: 'Skin Tone Detection & Recommendation',
      status: 'Published',
      tech: ['TensorFlow', 'OpenCV', 'Python'],
      description:
        'CNN classifying skin tone and recommending skincare, trained on 23,000+ UTKFace images across 5 classes.',
      framing: 'Validated CNN model evaluation and class-imbalance handling across 5 skin-tone classes.',
      publication: true,
      metrics: [
        { label: 'Accuracy', value: '81.12%' },
        { label: 'Classes', value: '5 skin-tone classes' },
      ],
    },
    {
      name: 'JavaScript Event Loop Debugger',
      status: 'Live',
      tech: ['JavaScript (ES6+)', 'Web Workers', 'HTML5', 'CSS3'],
      description:
        'Interactive call-stack tracer visualizing the Call Stack, Web APIs, Microtask Queue, and Callback Queue.',
      framing: 'Tested asynchronous JavaScript execution paths across Call Stack, Web APIs, and task queues.',
    },
  ],
  education: AI_ML.education,
  leadership: [
    {
      role: 'Rank #12 across Asia',
      org: 'Mood Indigo 2025, IIT Bombay',
      period: '2025',
      detail: 'Top competitive rank across Asia at IIT Bombay’s national college festival.',
    },
    {
      role: 'Public Relations Head',
      org: 'AI Coding Club, GHRCEM',
      period: 'College tenure',
      detail: 'Community and external communications for the campus coding club.',
    },
    {
      role: 'Finance & Sponsorship Head',
      org: 'Entrepreneurship Cell (E-Cell), GHRCEM',
      period: 'College tenure',
      detail: 'Budgets and sponsor relations for the entrepreneurship cell.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Technical & Customer Support Engineer — /resume/support           */
/*  Role-locked: troubleshooting, communication, operations only.     */
/* ------------------------------------------------------------------ */
const SUPPORT: ResumeConfig = {
  mode: 'support',
  label: 'Technical & Customer Support Engineer',
  headline: 'Technical & Customer Support Engineer — Troubleshooting & Operations',
  summary:
    'Support engineer debugging live applications and explaining complex backend and ML concepts in plain English. '
    + 'Production reliability for Despion AI and HealthBridge AI — incident triage, API/log debugging, cloud '
    + 'operations (Vercel, Render, Oracle Cloud), and clear stakeholder communication. Proven campus leadership: '
    + 'PR Head (AI Coding Club) and Finance & Sponsorship Head (E-Cell), GHRCEM.',
  skills: [
    'Technical Troubleshooting',
    'Root-Cause Analysis',
    'Customer & Stakeholder Communication',
    'Incident Triage & Escalation',
    'Python Automation Scripting',
    'SQL Basics',
    'API & Log Debugging',
    'Cloud Deployment Operations (Vercel, Render, Oracle Cloud)',
    'Documentation & Plain-Language Explanations',
    'Cross-Team Coordination',
  ],
  experience: [
    {
      role: 'Data Analysis Intern',
      company: 'Extion Infotech',
      location: 'Pune, Maharashtra',
      period: 'Jan 2026 – Jul 2026',
      summary: 'Customer Churn Prediction using ML — communicated results and model behavior to stakeholders.',
      bullets: [
        'Translated ML model outputs and churn drivers into plain-language findings for non-technical stakeholders.',
        'Documented the churn prediction pipeline and supported stakeholder questions on results.',
      ],
    },
    {
      role: 'AI & Deep Learning Research Intern',
      company: 'IIT Patna',
      location: 'Patna, Bihar',
      period: 'May 2024 – Jul 2024',
      summary: 'CNN-based disaster prediction — documented preprocessing and evaluation for team handoff.',
      bullets: [
        'Documented image-preprocessing and model-evaluation workflows for team consumption.',
        'Communicated research findings and model limitations clearly to supervisors.',
      ],
    },
  ],
  projects: [
    {
      name: 'Despion AI',
      status: 'Live',
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'Google Gemini', 'Docker', 'Oracle Cloud', 'Vercel'],
      description:
        'Multi-tenant RAG platform: upload documents, ask questions, get role-filtered answers with citations.',
      framing: 'Production support for a live multi-tenant RAG platform: incident triage, API/debugging, and user communication.',
      metrics: [
        { label: 'Users', value: 'Multi-tenant orgs' },
        { label: 'Support', value: 'Plain-language explanations' },
      ],
    },
    {
      name: 'HealthBridge AI',
      status: 'Live',
      tech: ['Python', 'FastAPI', 'Streamlit', 'Groq', 'Render', 'Streamlit Cloud'],
      description:
        'Automated symptom-analysis platform suggesting possible conditions and next steps.',
      framing: 'Live-user support for a healthcare AI platform — symptom analysis, triage, and clear next-step guidance.',
    },
  ],
  education: AI_ML.education,
  leadership: [
    {
      role: 'Rank #12 across Asia',
      org: 'Mood Indigo 2025, IIT Bombay',
      period: '2025',
      detail: 'Top competitive rank across Asia at IIT Bombay’s national college festival.',
    },
    {
      role: 'Public Relations Head',
      org: 'AI Coding Club, GHRCEM',
      period: 'College tenure',
      detail: 'Community and external communications for the campus coding club.',
    },
    {
      role: 'Finance & Sponsorship Head',
      org: 'Entrepreneurship Cell (E-Cell), GHRCEM',
      period: 'College tenure',
      detail: 'Budgets and sponsor relations for the entrepreneurship cell.',
    },
  ],
};

export const RESUME_CONFIGS: Record<Mode, ResumeConfig> = {
  'ai-ml': AI_ML,
  dev: DEV,
  qa: QA,
  support: SUPPORT,
};

export function resumeConfigFor(mode: Mode): ResumeConfig {
  return RESUME_CONFIGS[mode] ?? RESUME_CONFIGS['ai-ml'];
}
