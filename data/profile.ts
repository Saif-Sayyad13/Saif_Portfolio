export type Mode = 'ai-ml' | 'dev' | 'support' | 'qa';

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
  status: 'Live' | 'Published' | 'v1 Live';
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

export interface LeadershipChapter {
  role: string;
  org: string;
  period: string;
  detail: string;
  bullets?: string[];
}

export interface Profile {
  contact: Contact;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  leadership: LeadershipChapter[];
  statusBadge: string;
  bio: Record<Mode, string>;
}

export const profile: Profile = {
  contact: {
    name: 'Saif Sayyad',
    location: 'Pune, Maharashtra',
    phone: '+91 7798692515',
    email: 'aaamansayyad.131@gmail.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
  },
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
  experience: [
    {
      role: 'Data Analysis Intern',
      company: 'Extion Infotech',
      location: 'Pune, Maharashtra',
      period: 'Jan 2026 – Jul 2026',
      summary:
        'Customer Churn Prediction using ML: EDA, feature engineering, and classification models in Python.',
      bullets: [
        'End-to-end customer churn prediction pipeline: preprocessing, exploratory data analysis, feature engineering, and model evaluation.',
        'Built and compared classification models in Python to predict churn risk and drivers.',
        'Validated results with QA-grade edge-case checks before handoff to stakeholders.',
      ],
      emphasizeIn: ['ai-ml', 'dev', 'qa'],
    },
    {
      role: 'AI & Deep Learning Research Intern',
      company: 'IIT Patna',
      location: 'Patna, Bihar',
      period: 'May 2024 – Jul 2024',
      summary:
        'CNN-based disaster prediction using image datasets: preprocessing, training, and model evaluation.',
      bullets: [
        'Preprocessed and evaluated image datasets for a CNN-based disaster prediction pipeline.',
        'Deep learning research internship focused on computer vision and model reliability.',
      ],
      emphasizeIn: ['ai-ml', 'qa'],
    },
  ],
  projects: [
    {
      id: 'despion-ai',
      name: 'Despion AI',
      tagline: 'Enterprise knowledge assistant — live v1',
      description:
        'Multi-tenant RAG platform: upload documents, ask questions, get role-filtered answers with citations.',
      detail:
        'Despion AI is a live, multi-tenant RAG (Retrieval-Augmented Generation) platform. Users upload documents, ask questions, and receive answers grounded in their own files with citations and role-based access control. It runs on FastAPI with PostgreSQL + pgvector for vector storage, local sentence-transformer embeddings, and Google Gemini for generation — fully Dockerized and deployed on Oracle Cloud and Vercel. Includes org management, role-based team invites, and a live admin dashboard tracking active users, uploads, and AI usage.',
      status: 'Live',
      liveUrl: undefined,
      repoUrl: undefined,
      tech: ['FastAPI', 'PostgreSQL', 'pgvector', 'sentence-transformers', 'Google Gemini', 'Docker', 'Oracle Cloud', 'Vercel'],
      leadIn: ['ai-ml', 'dev', 'qa', 'support'],
      order: { 'ai-ml': 1, dev: 1, support: 2, qa: 1 },
      metrics: [
        { label: 'Tenants', value: 'Multi-tenant' },
        { label: 'Vector store', value: 'PostgreSQL + pgvector' },
        { label: 'LLM', value: 'Google Gemini' },
      ],
    },
    {
      id: 'healthbridge-ai',
      name: 'HealthBridge AI',
      tagline: 'Live AI healthcare platform',
      description: 'Automated symptom analysis that suggests possible conditions and next steps from user-reported symptoms.',
      detail:
        'HealthBridge AI is a live AI healthcare platform for automated symptom analysis. Users report symptoms and the system suggests possible conditions and next steps. The stack is Python with a FastAPI backend, a Streamlit frontend, and Groq (Llama 3.3 70B) for clinical reasoning. Deployed on Render and Streamlit Cloud.',
      status: 'Live',
      liveUrl: undefined,
      repoUrl: undefined,
      tech: ['Python', 'FastAPI', 'Streamlit', 'Groq', 'Llama 3.3 70B', 'Render', 'Streamlit Cloud'],
      leadIn: ['dev', 'support', 'qa', 'ai-ml'],
      order: { 'ai-ml': 3, dev: 2, support: 1, qa: 2 },
    },
    {
      id: 'skin-tone-cnn',
      name: 'Skin Tone Detection & Recommendation',
      tagline: 'IEEE-published computer vision research',
      description: 'CNN that classifies skin tone and recommends skincare, trained on 23,000+ UTKFace images across 5 skin-tone classes.',
      detail:
        'IEEE-published computer vision research: a TensorFlow + OpenCV CNN that classifies skin tone and recommends skincare. Trained on 23,000+ UTKFace images across 5 skin-tone categories with dropout, batch normalization, and hyperparameter tuning, reaching 81.12% accuracy.',
      status: 'Published',
      liveUrl: undefined,
      repoUrl: undefined,
      tech: ['TensorFlow', 'OpenCV', 'Python', 'Jupyter', 'Google Colab'],
      leadIn: ['ai-ml', 'qa'],
      order: { 'ai-ml': 2, dev: 3, support: 3, qa: 3 },
      metrics: [
        { label: 'Dataset', value: '23,000+ images' },
        { label: 'Classes', value: '5 skin-tone classes' },
        { label: 'Accuracy', value: '81.12%' },
      ],
      publication: true,
    },
    {
      id: 'deepcolor',
      name: 'DeepColor',
      tagline: 'Live · AI black-and-white photo colorization',
      description: 'AI-powered colorization of black-and-white photos, live as a web deployment.',
      detail:
        'DeepColor is a live deployed application that colorizes black-and-white photos using deep learning. It maps grayscale inputs to realistic color outputs and is available as a live web demo with source on GitHub. Use the liveUrl / repoUrl fields below to point them at your exact deployment and repository.',
      status: 'Live',
      liveUrl: 'https://vercel.app',
      repoUrl: 'https://github.com',
      tech: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI', 'Vercel'],
      leadIn: ['dev', 'ai-ml', 'qa', 'support'],
      order: { 'ai-ml': 5, dev: 3, support: 4, qa: 4 },
    },
    {
      id: 'event-loop-debugger',
      name: 'JavaScript Event Loop Debugger',
      tagline: 'Interactive call-stack tracer',
      description: 'Real-time visualizer animating the Call Stack, Web APIs, Microtask Queue, and Callback Queue.',
      detail:
        'An interactive JavaScript Event Loop visualizer built with ES6+, Web Workers, and HTML5/CSS3. It animates the Call Stack, Web APIs, Microtask Queue, and Callback Queue in real time so you can watch exactly how asynchronous JavaScript executes — useful for debugging event-loop behavior and teaching concurrency.',
      status: 'Live',
      liveUrl: undefined,
      repoUrl: undefined,
      tech: ['JavaScript (ES6+)', 'Web Workers', 'HTML5', 'CSS3'],
      leadIn: ['dev', 'qa', 'support'],
      order: { 'ai-ml': 4, dev: 4, support: 3, qa: 5 },
    },
    {
      id: 'resumeforge',
      name: 'ResumeForge',
      tagline: 'Client-side résumé builder — live preview, 9 templates, PDF export',
      description:
        'A single-page résumé builder that runs entirely in the browser: type on the left, watch a real A4 preview on the right, download a sharp PDF.',
      detail: `Problem: job seekers lose hours to document formatting, and most online résumé builders track users or lock PDF exports behind paywalls.

Architecture: a zero-dependency, single-page client app — vanilla HTML/CSS/JS with an A4 page-pagination engine, 9 switchable templates (Aurora, Slate, Classic, Minimal, Executive, Elegant, Compact ATS, Bold, Timeline), undo/redo, autosave, dark mode, and JSON backup. html2canvas and jsPDF are bundled for offline use; PDF export renders at 3× resolution with a hidden selectable text layer and clickable links, so the output is recruiter- and ATS-friendly.

Impact: build, preview, and download a polished résumé entirely in the browser, with nothing uploaded anywhere — works fully offline, on desktop and phones.`,
      status: 'Live',
      liveUrl: 'https://resumeforge-six-gold.vercel.app',
      repoUrl: 'https://github.com/Saif-Sayyad13/Resume_Forge',
      tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'html2canvas', 'jsPDF', 'Node.js'],
      leadIn: ['dev', 'ai-ml'],
      order: { 'ai-ml': 5, dev: 5, support: 5, qa: 5 },
      metrics: [
        { label: 'Templates', value: '9' },
        { label: 'Build step', value: 'None' },
      ],
    },
    {
      id: 'pune-gta',
      name: 'Pune GTA (v1)',
      tagline: 'Open-world delivery-rider game set in stylised Pune — Godot 4.3',
      description:
        'Pune GTA (v1) is a playable open-world vertical slice set in a stylised Pune (FC Road, JM Road, Camp, Koregaon Park). You ride a bike through a 6-minute shift, picking up food/parcel/passenger orders and delivering them for base pay plus time bonus and tips, while police heat, traffic, cows, potholes, and monsoon weather try to end your run early. Earnings unlock garage upgrades (Engine, Tyres, Suspension, Nitro, Fuel tank, Brakes — 5 tiers each) and progress autosaves.',
      detail:
        'Pune GTA (v1) is a single-player, code-generated open world built in Godot 4.3 with the GL Compatibility renderer — no external assets; every model, sound effect, and UI screen is procedurally generated from GDScript. The shift loop drives the game: orders spawn across the city, you drive into glowing pickup markers and blue drop-off markers, and pay scales with speed, care (fragile parcels), and customer satisfaction. Crashing into traffic or cows raises police heat (5 stars impounds the bike); fuel must be refilled at petrol zones; potholes and speed breakers hurt at speed; monsoon rain makes roads slippery. The Garage lets you spend banked earnings on Engine, Tyres, Suspension, Nitro, Fuel tank, and Brakes (5 tiers each), and SaveManager autosaves progress. Architecture-wise it runs on Godot 3D physics with custom collision layers, a procedural city generator with chunk streaming, LOD and occlusion culling, traffic AI, gang/police/emergency systems, time & weather, district & rumour systems, a metro system, procedural SFX, radio/slang audio, and puddle/vehicle-deformation shaders. It ships with a headless smoke test (45 checks) and export presets for Web, Windows, Linux, and macOS; the ~34 MB Web export deploys to Vercel as a static site, while the macOS app (147 MB) and Windows exe (84 MB) stay out of git (>50 MB) and attach to a GitHub v1.0.0 release.',
      status: 'v1 Live',
      liveUrl: undefined,
      repoUrl: 'https://github.com/Saif-Sayyad13/Pune_GTA',
      tech: ['Godot 4.3', 'GDScript', 'GL Compatibility Renderer', 'Git/GitHub'],
      leadIn: ['dev', 'qa', 'support'],
      order: { 'ai-ml': 6, dev: 2, support: 3, qa: 3 },
      metrics: [
        { label: 'Engine', value: 'Godot 4.3' },
        { label: 'Language', value: 'GDScript' },
        { label: 'Shift loop', value: '6 minutes' },
        { label: 'Garage upgrades', value: '6 systems × 5 tiers' },
      ],
    },
  ],
  skills: [
    { area: 'AI / ML', skills: ['TensorFlow', 'OpenCV', 'Python', 'Google Gemini', 'Groq', 'Jupyter', 'Google Colab'], emphasizeIn: ['ai-ml', 'qa'] },
    { area: 'QA & Testing', skills: ['Playwright', 'API & RAG pipeline validation', 'Edge-case testing', 'Manual testing', 'CI/CD quality gates', 'Bug triage & regression verification'], emphasizeIn: ['qa', 'dev', 'support'] },
    { area: 'Backend & Infra', skills: ['FastAPI', 'PostgreSQL', 'Docker', 'Oracle Cloud', 'Vercel', 'Render', 'Git/GitHub'], emphasizeIn: ['dev'] },
    { area: 'Diagnosis & Communication', skills: ['Python', 'SQL', 'Deployment monitoring', 'Technical writing', 'Stakeholder communication'], emphasizeIn: ['support', 'qa'] },
    { area: 'Tools', skills: ['VS Code', 'Git/GitHub', 'Tailwind CSS', 'HTML', 'CSS'], emphasizeIn: ['dev', 'support'] },
  ],
  leadership: [
    {
      role: 'Class Representative (CR)',
      org: 'GHRCEM, Pune — B.Tech AI',
      period: '1st Year – Final Year (2022 – 2026)',
      detail: 'Elected Class Representative across all four years of engineering; the bridge between students and faculty.',
    },
    {
      role: 'President — Fresher\'s Party',
      org: 'GHRCEM Campus Events',
      period: 'College tenure',
      detail: 'Conceptualized, hosted, and executed 13+ major college events. Also served as PR Head (AI Coding Club) and Finance & Sponsorship Head (E-Cell).',
      bullets: [
        'President, Fresher\'s Party — hosted and led the college\'s flagship welcome event.',
        '13+ major campus events conceptualized and executed end-to-end.',
        'PR Head, AI Coding Club — community and external communications.',
        'Finance & Sponsorship Head, E-Cell — budgets and sponsor relations.',
      ],
    },
    {
      role: 'NSS Captain',
      org: 'National Service Scheme (NSS)',
      period: 'Final Year · 2 years active volunteer',
      detail: 'Ground-level service leadership: rural outreach camps, village teaching, blood donation camps, and cooking for camp teams by hand.',
      bullets: [
        'Led rural outreach camps — planted trees, guided villagers, and taught & played with local village children.',
        'Organized community blood donation camps end-to-end.',
        'Cooked breakfast, lunch, and dinner by hand for camp teams — leading from the front with humility and grit.',
      ],
    },
    {
      role: 'Competitor',
      org: 'Mood Indigo 2025, IIT Bombay',
      period: '2025',
      detail: 'Ranked #12 across Asia at Mood Indigo 2025, IIT Bombay\'s national college festival.',
    },
  ],
  statusBadge: 'AVAILABLE FOR HIRE · B.TECH AI 2026 · IEEE PUBLISHED',
  bio: {
    'ai-ml': "I build ML systems and ship them as APIs. B.Tech AI '26 graduate; IEEE-published CNN research (81.12% on 23k+ UTKFace images); multi-tenant RAG on FastAPI, pgvector, and Gemini.",
    dev: 'I ship full-stack Python systems, end to end. FastAPI backends, PostgreSQL, Docker, and deployments on Oracle Cloud, Vercel, and Render — including Despion AI and HealthBridge AI.',
    support: 'I debug live applications and explain them in plain English. Running Despion AI and HealthBridge AI in production, translating backend and ML concepts for non-technical stakeholders.',
    qa: 'I verify what ships — manually and with automation. Playwright end-to-end tests, API/RAG pipeline validation, edge-case debugging, and CI/CD quality gates. Quality assurance that keeps production reliable.',
  },
};
