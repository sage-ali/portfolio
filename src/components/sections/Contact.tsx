"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const links = [
  {
    label: "Email",
    value: "aliagboola1@gmail.com",
    href: "mailto:aliagboola1@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/sage-ali",
    href: "https://github.com/sage-ali",
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-6 max-w-6xl mx-auto px-6">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-5xl sm:text-6xl font-bold tracking-tight mb-4"
      >
        Contact<span className="text-teal-400">.</span>
      </motion.h2>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="text-zinc-500 mb-16 max-w-md"
      >
        Open to backend and fullstack engineering roles. If you're building
        something and need someone who ships, reach out.
      </motion.p>

      <motion.div
        className="flex flex-col sm:flex-row gap-4"
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {links.map(({ label, value, href, external }) => (
          <motion.a
            key={label}
            variants={fadeUp}
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="group flex items-center justify-between gap-6 flex-1 p-5 rounded-xl border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900/40 transition-all"
          >
            <div>
              <p className="text-xs font-mono text-teal-400 uppercase tracking-widest mb-1">
                {label}
              </p>
              <p className="text-sm text-zinc-300 group-hover:text-white transition-colors">
                {value}
              </p>
            </div>
            <span className="text-zinc-600 group-hover:text-zinc-300 transition-colors text-lg">
              ↗
            </span>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
