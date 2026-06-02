"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-6 max-w-6xl mx-auto px-6">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-5xl sm:text-6xl font-bold tracking-tight mb-4"
      >
        Projects<span className="text-teal-400">.</span>
      </motion.h2>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-zinc-500 mb-10 max-w-xl"
      >
        Work I built during HNG XIV — each one shipped under a real deadline
        with a real review process.
      </motion.p>

      <motion.div
        className="grid md:grid-cols-2 gap-6"
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {projects.map((project) => (
          <motion.article
            key={project.id}
            variants={fadeUp}
            className="group flex flex-col border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <span className="font-mono text-xs text-teal-400">
                {project.id}
              </span>
              <div className="flex items-center gap-3">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 hover:text-white transition-colors"
                >
                  GitHub ↗
                </Link>
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-teal-400 hover:text-teal-300 transition-colors"
                  >
                    Live ↗
                  </Link>
                )}
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">
              {project.name}
            </h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-5">
              {project.description}
            </p>

            <ul className="space-y-1.5 mb-6 flex-1">
              {project.built.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-zinc-400">
                  <span className="text-teal-400 mt-0.5 shrink-0">▸</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-zinc-500 border border-zinc-800 rounded-md px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
