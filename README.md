# sage-ali.vercel.app

Personal portfolio built with Next.js 15, Tailwind CSS v4, shadcn/ui, and Framer Motion.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Animations | Framer Motion |
| Font | Geist (Sans + Mono) |
| Deploy | Vercel |

## Sections

- **Hero** — name, title, location, bio, CTAs
- **About** — bio, quick stats, skills linked to evidence projects
- **Projects** — 6 HNG XIV projects with personal contribution bullets
- **Team Work** — 29 merged PRs on Flowbrand API, HNG XIV stage-6 scoresheet (80/100, top performer)
- **Reflection** — 6 specific learnings from the internship
- **Contact** — email and GitHub

## Local dev

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

```bash
# Optional — prevents GitHub API rate limiting on the contributions section
GITHUB_TOKEN=ghp_your_token_here
```

## Deploy

Linked to Vercel. Push to `main` to deploy.

```bash
vercel --prod   # manual deploy
```

## Project structure

```
src/
  app/
    layout.tsx        # root layout — Navbar, Footer, metadata
    page.tsx          # assembles all sections
    globals.css       # dark theme, Tailwind base
  components/
    layout/
      Navbar.tsx      # sticky nav with hamburger on mobile
      Footer.tsx
    sections/
      Hero.tsx
      About.tsx
      Projects.tsx
      Contributions.tsx
      Reflection.tsx
      Contact.tsx
    ui/               # shadcn components
  data/
    projects.ts       # project metadata (name, stack, built, links)
  lib/
    github.ts         # PR data + scoresheet for Contributions section
    motion.ts         # shared Framer Motion variants
```

## Commit history

Built one section at a time, one commit per section — see `plan.md` for the full build sequence.
