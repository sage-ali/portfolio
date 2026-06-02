# Portfolio Build Plan

## Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Deploy**: Vercel
- **Font**: Geist (Next.js default, clean and dev-appropriate)

---

## Sections (top to bottom)

### 1. Navbar

- Name/logo on the left
- Nav links on the right: About, Projects, Deep Dive, Contributions, Contact
- Sticky, minimal, no hamburger menu on desktop
- Mobile: collapsible

### 2. Hero

- Full name: **Sage Ali**
- Title: **Full Stack Engineer**
- Location/timezone: **Lagos, Nigeria · WAT (UTC+1)**
- One-line bio: "I build products end-to-end — REST APIs, databases, and the interfaces people use every day."
- Two CTAs: `View Projects` (scrolls down) + `GitHub` (external link)
- Dark theme, faint grid background

### 3. About + Backend Skills (evidence-linked)

- Short paragraph: full stack engineer, HNG XIV internship (FE + BE tracks), what you bring
- Skills section is NOT a tag cloud — each skill is listed with the project that proves it:

| Skill | Evidence project |
|---|---|
| REST API design (NestJS) | Insighta API, Flowbrand API |
| Database modeling (Prisma + PostgreSQL) | Insighta API, BE-stage-1 |
| Authentication (JWT, Guards) | Flowbrand API, BE-stage-1 |
| Background jobs / queues | Flowbrand API |
| Docker + docker-compose | Insighta API, BE-stage-1 |
| CI/CD (GitHub Actions) | FE3 Habit Tracker, FE4 Summarizer |
| Testing (Vitest, Playwright) | FE3 Habit Tracker, BE-stage-0 |
| WebSockets | FE2 E2E Chat |

### 4. HNG Projects

Five cards. Each card has:

- Project name + one-line description
- Tech stack tags
- **"What I built"** — 2-3 bullet points on personal contribution
- GitHub link (+ live link if available)

| # | Project | Description | What I built |
|---|---------|-------------|--------------|
| 1 | Insighta API | AI-powered intelligence profiles platform | NLP query engine, CSV bulk import, Prisma schema, REST endpoints, Docker setup |
| 2 | Insighta CLI | CLI for querying the Insighta API | Full CLI from scratch: commands, auth flow, output formatting |
| 3 | Habit Tracker PWA | Offline-capable Next.js PWA | App shell, service worker, Playwright e2e suite, GitHub Actions CI |
| 4 | AI Page Summarizer | Chrome extension for AI page summaries | Extension manifest, background service worker, popup UI, content script |
| 5 | E2E Encrypted Chat | Real-time chat with Web Crypto encryption | Key generation/exchange, encrypt/decrypt pipeline, WebSocket integration |

### 5. Featured Project Deep Dive — Insighta API

This is the most technically substantial BE project. Goes deeper than a card:

- **The problem**: HNG needed a backend service to store, query, and classify intelligence profiles at scale, with support for natural-language queries and bulk CSV imports
- **Architecture**: NestJS modular architecture → REST layer → Service layer → Prisma ORM → PostgreSQL. Separate modules for profiles, classification, auth, and CSV ingestion
- **Key endpoints**:
  - `POST /profiles` — create a profile with validation
  - `GET /profiles?q=` — NLP-powered search query
  - `POST /profiles/import` — bulk CSV upload and parse
  - `GET /profiles/:id/classify` — AI classification trigger
- **Technical challenge**: Handling duplicate detection during CSV bulk import without doing N individual DB queries. Solved by batching the insert with Prisma's `createMany` + `skipDuplicates`, then returning a diff of what was skipped vs inserted
- **Proof**: GitHub link to repo

### 6. GitHub Contributions — Flowbrand API

- Title: "Team Product Contribution"
- Context: "Built features on **Flowbrand** — a production API serving the HNG cohort's team product. Worked alongside other engineers with PR reviews, branch discipline, and real merge cycles."
- Fetch merged PRs from GitHub API server-side:
  `GET /repos/hngprojects/flowbrand-api/pulls?state=closed&per_page=100`
  Filter: `pull.user.login === 'sage-ali'` and `pull.merged_at !== null`
- Display as PR cards: title, date merged, link to PR
- Static fallback if rate-limited
- Link to full commit history

### 7. Learning Reflection

Short section (4-6 sentences), honest and specific:

- What changed about how you design APIs from stage 0 to stage 3
- One specific mistake you made and what you learned from it
- What you'd do differently now

*Content to be written by the user — placeholder in code, filled before final deploy.*

### 8. Contact

- "Open to backend and fullstack engineering roles."
- Email · GitHub · LinkedIn — large, easy to click
- Email: <aliagboola1@gmail.com>
- GitHub: github.com/sage-ali

---

## Commit Sequence

| Commit | What ships |
|--------|-----------|
| **#1** | Scaffold: `create-next-app`, install shadcn/ui, clean boilerplate |
| **#2** | Layout: Navbar + Footer components wired into root layout |
| **#3** | Hero section — name, title, bio, CTAs |
| **#4** | About + Skills section |
| **#5** | Projects section — data file + cards grid |
| **#6** | GitHub Contributions section — API fetch + PR cards |
| **#7** | Contact section |
| **#8** | Polish — animations (framer-motion or CSS), mobile QA, SEO metadata |
| **#9** | Vercel config + final deploy |

---

## File Structure (target)

```
src/
  app/
    layout.tsx          # root layout with Navbar + Footer
    page.tsx            # assembles all sections
    globals.css
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      Hero.tsx
      About.tsx
      Projects.tsx
      Contributions.tsx
      Contact.tsx
    ui/                 # shadcn components live here
  data/
    projects.ts         # project list with metadata
  lib/
    github.ts           # GitHub API fetch logic
```

---

## Design Decisions

- **Dark theme by default** — suits a developer portfolio, no theme toggle needed
- **No animations in first pass** — ship clean, add motion in commit #8
- **GitHub API called server-side** (Next.js Server Component) — no CORS, can add token via env var
- **No CMS** — data lives in `src/data/projects.ts`, easy to edit
- **No `node_modules` committed** — `.gitignore` will cover it
