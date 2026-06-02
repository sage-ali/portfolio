const skills = [
  {
    category: "Backend",
    items: [
      { skill: "REST API design (NestJS)", evidence: "Insighta API, Flowbrand API" },
      { skill: "Database modelling (Prisma + PostgreSQL)", evidence: "Insighta API" },
      { skill: "Authentication (JWT, Guards)", evidence: "Flowbrand API, Insighta API" },
      { skill: "Background jobs & queues", evidence: "Flowbrand API" },
      { skill: "Docker + docker-compose", evidence: "Insighta API" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { skill: "React & Next.js (App Router)", evidence: "Insighta Web, Habit Tracker" },
      { skill: "TypeScript", evidence: "All projects" },
      { skill: "PWA & service workers", evidence: "Habit Tracker" },
      { skill: "Chrome Extension APIs", evidence: "AI Summarizer" },
      { skill: "WebSockets + Web Crypto API", evidence: "E2E Chat" },
    ],
  },
  {
    category: "Tooling & Process",
    items: [
      { skill: "CI/CD (GitHub Actions)", evidence: "Habit Tracker, Summarizer" },
      { skill: "Testing (Vitest, Playwright)", evidence: "Habit Tracker" },
      { skill: "pnpm workspaces", evidence: "Insighta Web, Habit Tracker" },
    ],
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 max-w-6xl mx-auto px-6">
      {/* section heading */}
      <h2 className="text-5xl sm:text-6xl font-bold tracking-tight mb-10">
        About<span className="text-teal-400">.</span>
      </h2>

      <div className="grid lg:grid-cols-2 gap-16">
        {/* bio */}
        <div className="space-y-5 text-zinc-400 text-base leading-relaxed">
          <p>
            I'm a full stack engineer based in Lagos, Nigeria. I work across the
            entire stack — designing and building REST APIs, modelling databases,
            wiring up auth flows, and shipping the frontend that sits on top.
          </p>
          <p>
            During <span className="text-zinc-200">HNG XIV</span>, I completed
            both the Frontend and Backend internship tracks simultaneously —
            shipping real features under tight deadlines, reviewing other
            engineers' code, and contributing to a shared production codebase.
          </p>
          <p>
            I care about code that is readable, systems that are observable, and
            APIs that are predictable. I don't cut corners on error handling or
            validation at the boundaries that actually matter.
          </p>

          {/* quick stats */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-800">
            <div>
              <p className="text-3xl font-bold text-white">6+</p>
              <p className="text-xs text-zinc-500 mt-1">Projects shipped</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">2</p>
              <p className="text-xs text-zinc-500 mt-1">HNG tracks (FE + BE)</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-teal-400">XIV</p>
              <p className="text-xs text-zinc-500 mt-1">HNG cohort</p>
            </div>
          </div>
        </div>

        {/* skills — evidence linked */}
        <div className="space-y-8">
          {skills.map((group) => (
            <div key={group.category}>
              <p className="text-xs font-mono text-teal-400 uppercase tracking-widest mb-3">
                {group.category}
              </p>
              <ul className="space-y-2">
                {group.items.map(({ skill, evidence }) => (
                  <li
                    key={skill}
                    className="flex items-start justify-between gap-4 text-sm border-b border-zinc-800/60 pb-2"
                  >
                    <span className="text-zinc-300">{skill}</span>
                    <span className="text-zinc-600 text-xs text-right shrink-0">
                      {evidence}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}