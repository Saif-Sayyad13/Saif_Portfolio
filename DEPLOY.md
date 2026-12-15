# Deploy Guide — saif-portfolio

Production-ready Next.js 15 portfolio. Deployed on Vercel (recommended).

## 1. Environment variables

Create `.env.production` (or add in Vercel Project → Settings → Environment Variables):

```bash
# Required for Saif-AI chat (Groq primary, Gemini fallback).
# The chat degrades gracefully to an offline fallback if these are absent.
GROQ_API_KEY=gsk_...
GOOGLE_GENERATIVE_AI_API_KEY=...

# Optional: raises GitHub API rate limits for the Live Engineering Pulse.
GITHUB_TOKEN=ghp_...

# Canonical site URL (used for sitemap, OG images, metadata).
NEXT_PUBLIC_SITE_URL=https://saif-portfolio.vercel.app
```

Get keys at:
- Groq: https://console.groq.com
- Google AI Studio: https://aistudio.google.com
- GitHub token: https://github.com/settings/tokens (read `public_repo` scope is enough)

## 2. Deploy on Vercel

```bash
# 1. Install Vercel CLI (if not already)
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy (from the repo root)
vercel

# 4. Link to a project and set production alias
vercel --prod
```

Or connect the GitHub repo in the Vercel dashboard — Vercel auto-detects Next.js and deploys on every push to `main`.

## 3. Build & test locally

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint . --max-warnings 0
npm run build       # next build
npm run dev         # next dev  (http://localhost:3000)
```

All three must pass before merging to `main`.

## 4. What works without API keys

- **Saif-AI chat** (`/api/chat`): falls back to grounded, keyword-matched answers when `GROQ_API_KEY`/`GOOGLE_GENERATIVE_AI_API_KEY` are missing. Rate limiting (20 req/min per IP) still applies.
- **Live Engineering Pulse** (`/api/github`): calls the public GitHub API unauthenticated (60 req/hour limit). Add `GITHUB_TOKEN` for 5000 req/hour.
- **OG images** (`/api/og`): generated dynamically per mode; no keys needed.

## 5. Route reference

| Route | Description |
|-------|-------------|
| `/` | AI/ML mode home (hero, RAG visualizer, chat) |
| `/dev` | Developer mode (topology map) |
| `/support` | Support mode (support flow) |
| `/resume/[mode]` | Print-ready resume per mode |
| `/api/chat` | Saif-AI chatbot (POST) |
| `/api/github` | GitHub pulse data (GET) |
| `/api/og` | Dynamic OpenGraph image per mode (GET) |

## 6. Checklist before deploy

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] `.env.production` vars set in Vercel dashboard
- [ ] `NEXT_PUBLIC_SITE_URL` matches the production domain
- [ ] OG images load for all three modes (`/api/og?mode=ai-ml\|dev\|support`)
