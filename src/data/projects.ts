export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  built: string[];
  github: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    name: "Insighta API",
    description:
      "AI-powered intelligence profiles platform with natural-language queries, CSV bulk import, and a full REST API.",
    stack: ["NestJS", "PostgreSQL", "Prisma", "Docker", "JWT"],
    built: [
      "Designed the full NestJS modular architecture (profiles, auth, classification, import)",
      "Built NLP-powered search endpoint and AI classification trigger",
      "Implemented CSV bulk import with Prisma createMany + skipDuplicates for duplicate detection",
      "Containerised the service with Docker and docker-compose",
    ],
    github: "https://github.com/sage-ali/profile-intelligence-query-engine",
    live: "https://intelligence-profile-bpjl.onrender.com",
  },
  {
    id: "02",
    name: "Insighta Web",
    description:
      "Web frontend for the Insighta intelligence profiles platform, connecting to the REST API.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    built: [
      "Built the full Next.js App Router frontend from scratch",
      "Wired up all API calls against the Insighta REST API",
      "Implemented authenticated routes and session handling",
    ],
    github: "https://github.com/sage-ali/insighta-web",
    live: "https://insighta-web-flax.vercel.app",
  },
  {
    id: "03",
    name: "Insighta CLI",
    description:
      "Command-line tool for querying and managing intelligence profiles via the Insighta API.",
    stack: ["TypeScript", "Node.js"],
    built: [
      "Built the entire CLI from scratch — commands, auth flow, output formatting",
      "Implemented token-based auth and persistent session storage",
      "Designed human-readable output with JSON and table modes",
    ],
    github: "https://github.com/sage-ali/insighta-cli",
  },
  {
    id: "04",
    name: "Habit Tracker PWA",
    description:
      "Offline-capable habit tracking Progressive Web App with e2e Playwright tests and GitHub Actions CI.",
    stack: ["Next.js", "PWA", "Playwright", "Vitest", "GitHub Actions"],
    built: [
      "Built the app shell with full offline support via service worker",
      "Wrote the complete Playwright e2e test suite covering core user flows",
      "Set up GitHub Actions CI pipeline — lint, unit tests, and e2e on every PR",
    ],
    github: "https://github.com/sage-ali/Habit-tracker-pwa",
    live: "https://habit-tracker-pwa-lemon.vercel.app",
  },
  {
    id: "05",
    name: "AI Page Summarizer",
    description:
      "Chrome extension that extracts and summarises any web page using an AI API.",
    stack: ["Vite", "TypeScript", "Chrome APIs", "Web Workers"],
    built: [
      "Wrote the Chrome extension manifest and background service worker",
      "Built the content script for full-page text extraction",
      "Implemented the popup UI and wired up the AI summarisation API call",
    ],
    github: "https://github.com/sage-ali/ai-page-summarizer",
  },
  {
    id: "06",
    name: "E2E Encrypted Chat",
    description:
      "Real-time chat application with end-to-end encryption using the browser's native Web Crypto API.",
    stack: ["React", "TypeScript", "WebSockets", "Web Crypto API"],
    built: [
      "Implemented ECDH key generation and public key exchange between peers",
      "Built the AES-GCM encrypt/decrypt pipeline — messages never leave the browser in plaintext",
      "Integrated WebSocket real-time transport with the crypto layer",
    ],
    github: "https://github.com/sage-ali/e2e-message-encryption",
    live: "https://e2e-message-encryption.vercel.app",
  },
];
