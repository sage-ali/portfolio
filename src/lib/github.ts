export type PullRequest = {
  number: number;
  title: string;
  summary: string;
  merged_at: string;
  html_url: string;
};

// The 4 PRs formally credited in the HNG XIV stage-6 scoresheet (80/100 — top performer)
// + 1 additional substantial feature PR
export const featuredPRs: PullRequest[] = [
  {
    number: 12,
    title: "feat: implement core queue infrastructure",
    summary:
      "Set up Bull + Redis queue infrastructure that became the backbone other engineers built against for the rest of the stage.",
    merged_at: "2026-05-18",
    html_url: "https://github.com/hngprojects/flowbrand-api/pull/12",
  },
  {
    number: 30,
    title: "refactor: make the Bull/Redis queue infrastructure more robust",
    summary:
      "Hardened the queue layer — idempotency, stall detection, and retry logic — making it production-safe under concurrent load.",
    merged_at: "2026-05-19",
    html_url: "https://github.com/hngprojects/flowbrand-api/pull/30",
  },
  {
    number: 35,
    title: "feat: implement funnel generation worker",
    summary:
      "Built the FunnelGenerationProcessor with full LLM orchestration and a multi-step fallback chain. 889 lines, 22 tests — the most substantial single contribution on the team that stage.",
    merged_at: "2026-05-19",
    html_url: "https://github.com/hngprojects/flowbrand-api/pull/35",
  },
  {
    number: 62,
    title: "feat(upload): document upload service",
    summary:
      "Built the async document upload pipeline end-to-end: validation, S3 storage, and a queue-backed text extraction processor. 520 lines across 13 files.",
    merged_at: "2026-05-20",
    html_url: "https://github.com/hngprojects/flowbrand-api/pull/62",
  },
  {
    number: 102,
    title: "refactor(api): normalise response envelope across all controllers",
    summary:
      "Standardised the API response shape across every controller — consistent status, data, and message fields for all endpoints.",
    merged_at: "2026-05-25",
    html_url: "https://github.com/hngprojects/flowbrand-api/pull/102",
  },
];

export const totalMergedPRs = 29;

// Scoresheet recognition (HNG XIV stage 6 — backend track)
export const scoresheet = {
  score: 80,
  maxScore: 100,
  recognition: "Top Performer — @Ali.A",
  reviewNote:
    "You anchor the load-bearing infrastructure. PR #35 (889 lines, 22 tests) is the most substantial single contribution on the team. Code quality is clean: no any types, service layer properly separated from controllers.",
  breakdown: [
    { label: "Engineering Quality", score: 16, max: 20 },
    { label: "Testing",             score: 16, max: 20 },
    { label: "Edge Case Handling",  score: 13, max: 15 },
    { label: "Architecture & Scalability", score: 13, max: 15 },
    { label: "Production Readiness", score: 9, max: 10 },
    { label: "Reliability & Observability", score: 7, max: 10 },
    { label: "Collaboration + Docs", score: 6, max: 10 },
  ],
};
