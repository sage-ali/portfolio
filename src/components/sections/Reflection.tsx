"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const reflections = [
  {
    label: "How my API design changed",
    body: "At stage 0 I was writing Express routes directly in index.ts with no separation. By Flowbrand I was thinking in modules first — what are the aggregates, where are the boundaries, what does the service layer own versus the controller. NestJS exception filters and interceptors taught me that cross-cutting concerns belong in the pipeline, not scattered across handlers.",
  },
  {
    label: "Race conditions — shape, not verb",
    body: "I used to think about race conditions by HTTP verb. Wrong lens. The right question is the operation pattern: read-modify-write, check-then-act, multi-step writes without a transaction, single-use token exchange. PR #84's bug was a GET→DELETE that wasn't atomic. PR #109's bug was three writes that needed a transaction. The verb was incidental both times.",
  },
  {
    label: "Error handling: catch specific or don't catch",
    body: "Broad catch clauses that return null convert 5xx infrastructure failures into 4xx client errors. The Redis outage looks like an invalid token. The DB being down looks like a user not found. I learned to only catch the error you expect — EntityNotFoundError, not Error — and let everything else propagate so it surfaces as a 5xx.",
  },
  {
    label: "Validation belongs at the boundary",
    body: "Checks that only use request data kept appearing in my service layer. By the time you're in the service you've already paid the cost of the request. If the check needs no async lookup, it belongs in the DTO. Cross-field validation, format checks, enum membership — all DTO work, not service work.",
  },
  {
    label: "Queue and Redis architecture",
    body: "Bull stores all jobs in Redis — there's no separate queue server. Understanding this made the whole architecture click: sessions, rate limits, distributed locks, and background jobs all live in the same Redis instance, separated by key naming conventions. The processor architecture taught me that who owns the failure matters — ExtractionProcessor swallows and records, FunnelGenerationProcessor rethrows and lets Bull retry.",
  },
  {
    label: "The thing I got wrong under pressure",
    body: "PR #35 shipped at 889 lines across 15 files. The funnel worker, LLM orchestration, fallback chain, and atomic DB writes are at least three logical concerns. I knew that while writing it and merged it anyway because the deadline was real. My lowest score was Collaboration + Docs (6/10). Smaller, stacked PRs are reviewable PRs — that's the one I carry forward.",
  },
];

const concepts = [
  "NestJS exception filters",
  "Interceptors & middleware",
  "Redis distributed locks (setNx)",
  "Bull queue processor patterns",
  "Backoff & jitter strategies",
  "DB indexing & composite indexes",
  "Cache invalidation patterns",
  "QueryRunner transaction management",
  "Idempotency guards",
  "TOCTOU race conditions",
];

export default function Reflection() {
  return (
    <section id="reflection" className="py-6 max-w-6xl mx-auto px-6">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-5xl sm:text-6xl font-bold tracking-tight mb-4"
      >
        Reflection<span className="text-teal-400">.</span>
      </motion.h2>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-zinc-500 mb-10 max-w-xl"
      >
        What changed during HNG XIV — honest and specific.
      </motion.p>

      <motion.div
        className="grid md:grid-cols-2 gap-6 mb-12"
        variants={stagger(0.09)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {reflections.map(({ label, body }) => (
          <motion.div
            key={label}
            variants={fadeUp}
            className="p-6 rounded-2xl border border-zinc-800 space-y-3"
          >
            <p className="text-xs font-mono text-teal-400 uppercase tracking-widest">
              {label}
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">{body}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* concepts gained strip */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="p-5 rounded-2xl border border-zinc-800/50 bg-zinc-900/20"
      >
        <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
          Concepts gained
        </p>
        <motion.div
          className="flex flex-wrap gap-2"
          variants={stagger(0.05)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {concepts.map((c) => (
            <motion.span
              key={c}
              variants={fadeUp}
              className="font-mono text-xs text-zinc-400 border border-zinc-800 rounded-md px-2.5 py-1"
            >
              {c}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
