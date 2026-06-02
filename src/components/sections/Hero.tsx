import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex items-center"
    >
      {/* subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #2dd4bf 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* fade to background at bottom */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="max-w-3xl">
          {/* location badge */}
          <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 border border-zinc-800 rounded-full px-3 py-1.5 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            Lagos, Nigeria · WAT (UTC+1)
          </span>

          {/* name */}
          <h1 className="text-7xl sm:text-8xl font-bold tracking-tight leading-none mb-6">
            Sage
            <br />
            Ali<span className="text-teal-400">.</span>
          </h1>

          {/* title */}
          <p className="text-xl sm:text-2xl text-zinc-400 font-medium mb-6">
            Full Stack Engineer —{" "}
            <span className="font-mono text-zinc-500 text-lg">
              NestJS · Next.js · TypeScript
            </span>
          </p>

          {/* bio */}
          <p className="text-zinc-500 text-base sm:text-lg leading-relaxed mb-10 max-w-xl">
            I build products end-to-end. REST APIs, databases, auth systems, and
            the interfaces people actually use. Currently completing{" "}
            <span className="text-zinc-300">HNG XIV</span> across both Frontend
            and Backend tracks.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center h-11 px-8 rounded-full bg-teal-400 text-black text-sm font-semibold hover:bg-teal-300 transition-colors"
            >
              View Projects
            </Link>
            <Link
              href="https://github.com/sage-ali"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-8 rounded-full border border-zinc-700 text-zinc-300 text-sm font-medium hover:bg-zinc-800/50 hover:text-white transition-colors"
            >
              GitHub →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
