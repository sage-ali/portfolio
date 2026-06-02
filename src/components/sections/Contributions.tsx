"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { featuredPRs, totalMergedPRs, scoresheet } from "@/lib/github";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export default function Contributions() {
  const remaining = totalMergedPRs - featuredPRs.length;

  return (
    <section id="contributions" className="py-6 max-w-6xl mx-auto px-6">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-5xl sm:text-6xl font-bold tracking-tight mb-4"
      >
        Team Work<span className="text-teal-400">.</span>
      </motion.h2>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-zinc-500 mb-8 max-w-xl"
      >
        Beyond solo projects, I contributed to{" "}
        <span className="text-zinc-300">Flowbrand</span> — a production NestJS
        API built by an HNG team. Real PRs, real reviews, real merge cycles.
      </motion.p>

      {/* scoresheet callout */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mb-12 p-5 rounded-2xl border border-teal-400/20 bg-teal-400/5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-3xl font-bold text-teal-400">
              {scoresheet.score}
              <span className="text-zinc-600 text-lg">/{scoresheet.maxScore}</span>
            </span>
            <div>
              <p className="text-xs font-mono text-teal-400 uppercase tracking-widest">
                Top Performer
              </p>
              <p className="text-xs text-zinc-500">HNG XIV · Stage 6 · Backend Track</p>
            </div>
          </div>
          <div className="sm:ml-auto">
            <span className="font-mono text-xs text-zinc-600">
              {totalMergedPRs} merged PRs
            </span>
          </div>
        </div>
        <blockquote className="text-sm text-zinc-400 leading-relaxed border-l-2 border-teal-400/40 pl-4 italic mb-5">
          "{scoresheet.reviewNote}"
        </blockquote>

        {/* animated score bars — parent triggers all bars together */}
        <motion.div
          className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        >
          {scoresheet.breakdown.map(({ label, score, max }) => (
            <div key={label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-zinc-400">{label}</span>
                <span className="font-mono text-zinc-500">
                  {score}<span className="text-zinc-700">/{max}</span>
                </span>
              </div>
              <div className="h-1 w-full rounded-full bg-zinc-800 overflow-hidden">
                <motion.div
                  className="h-1 rounded-full bg-teal-400/70"
                  variants={{
                    hidden: { width: "0%" },
                    show: {
                      width: `${(score / max) * 100}%`,
                      transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
                    },
                  }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* featured PRs — staggered */}
      <motion.div
        className="space-y-3 mb-8"
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {featuredPRs.map((pr, i) => (
          <motion.div key={pr.number} variants={fadeUp}>
            <Link
              href={pr.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6 group p-5 rounded-xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/40 transition-all"
            >
              <div className="flex items-center gap-2 shrink-0">
                {i < 4 && (
                  <span className="inline-flex items-center text-xs font-mono text-teal-400 border border-teal-400/30 bg-teal-400/5 rounded-full px-2 py-0.5">
                    credited
                  </span>
                )}
                <span className="text-xs text-zinc-600 font-mono">#{pr.number}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors mb-1">
                  {pr.title}
                </p>
                <p className="text-xs text-zinc-500 leading-relaxed">
                  {pr.summary}
                </p>
              </div>
              <span className="hidden sm:block text-zinc-600 group-hover:text-zinc-400 transition-colors self-center">
                ↗
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* remaining summary */}
      <div className="flex items-start gap-3 p-4 rounded-xl border border-zinc-800/50 bg-zinc-900/20 mb-8">
        <span className="font-mono text-xs text-zinc-500 border border-zinc-800 rounded-full px-2 py-0.5 shrink-0 mt-0.5">
          +{remaining} more
        </span>
        <p className="text-xs text-zinc-500 leading-relaxed">
          The remaining {remaining} merged PRs cover deploy promotions, queue
          reliability hardening, auth improvements, logger coverage, database
          migration management, and bug fixes across the stack.{" "}
          <Link
            href="https://github.com/hngprojects/flowbrand-api/pulls?q=is:merged+author:sage-ali"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-white transition-colors underline underline-offset-2"
          >
            View all on GitHub ↗
          </Link>
        </p>
      </div>

      <div className="pt-6 border-t border-zinc-800">
        <Link
          href="https://github.com/hngprojects/flowbrand-api"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-zinc-500 hover:text-white transition-colors"
        >
          github.com/hngprojects/flowbrand-api ↗
        </Link>
      </div>
    </section>
  );
}
