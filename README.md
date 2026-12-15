# Saif Portfolio

Portfolio of **Saif Sayyad** — AI/ML engineer, full-stack developer, IEEE-published researcher. Available for hire.

Built with Next.js 15 (App Router, Static Export), TypeScript strict mode, Tailwind CSS v4, React Server Components + Zustand, IndexedDB, Transformers.js, Three.js, and Lucide React.

## What's inside

| Section | What it shows |
|---|---|
| Hero | Role switcher (AI/ML · Dev · Support), status badge, resume download, contact |
| Selected work | Bento grid of project cards; click a card to open its case-study drawer |
| QA / Testing | Automation Testing + Manual Testing competencies |
| Live Engineering Pulse | GitHub repos, stars, contributions heatmap (live + fallback) |
| Multi-tenant RAG pipeline | Despion AI architecture visualizer |
| Contact card | Email, phone, location, LinkedIn, GitHub |
| Resume | Print-ready PDF per mode (`/resume/ai`, `/resume/dev`, `/resume/support`) |

## Tech stack

- **Framework:** Next.js 15.5.29 (App Router) + Static Export
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 with CSS variables
- **Fonts:** IBM Plex Sans, IBM Plex Mono
- **Icons:** Lucide React
- **3D:** Three.js + @react-three/fiber / @react-three/drei
- **Animation:** Framer Motion
- **Deployment:** Vercel, Cloudflare Pages, Netlify, GitHub Pages

## Local development

```bash
# install dependencies
npm install

# run dev server (http://localhost:3000)
npm run dev

# type-check
npm run typecheck

# lint
npm run lint

# production build
npm run build
```

## Project structure

```
app/               # Next.js App Router pages (/, /dev, /support, /resume/[mode], /api/*)
components/        # React components (hero, projects, chat, mesh3d, qa-section, …)
data/              # profile.ts (projects, experience, skills, leadership)
lib/               # utils, mode config, site config
public/            # static assets
```

## License

MIT

---

Built and maintained by Saif Sayyad. [linkedin.com/in/saifsayyad13](https://linkedin.com/in/saifsayyad13) · [github.com/Saif-Sayyad13](https://github.com/Saif-Sayyad13)
