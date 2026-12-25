"use client";

import { Reveal } from "./Reveal";

const items = [
  {
    period: "2024",
    label: "Game servers",
    title: "Scalable Minecraft systems",
    desc: "Started working on Hypixel SkyBlock, a non-Spigot recreation spanning Minecraft 1.8–1.21 focused on clean abstraction and scalable Java architecture.",
    skills: ["Java", "Game architecture", "Networking"],
  },
  {
    period: "2025",
    label: "Systems & CV",
    title: "Multi-domain engineering",
    desc: "Built SheepWars on Minestom 1.21.4, a URL fraud detection browser extension (SafeLink Scanner), MediaPipe hand-tracking gesture control, a C student management CLI, and MongoDB/MySQL tutorials.",
    skills: ["Java", "Minestom", "JavaScript", "Python", "C"],
  },
  {
    period: "Early 2026",
    label: "Full-stack web",
    title: "Intelligent web tooling",
    desc: "Shipped Smart Link Hub Generator for the Advitiya 2026 hackathon with rule-based routing, click analytics, and MongoDB Atlas, alongside this Next.js portfolio.",
    skills: ["TypeScript", "Next.js", "MongoDB", "Tailwind CSS"],
  },
  {
    period: "Late 2026",
    label: "Current focus",
    title: "Simulation & desktop apps",
    desc: "Worked on Thermo Shelter 1 (Next.js + FastAPI thermal simulator with 3D visualization) and FlowState / Focus Forge (Java 21 + JavaFX desktop productivity analyzer), while practicing DSA in C++.",
    skills: ["Java 21", "JavaFX", "FastAPI", "TypeScript", "C++"],
    isCurrent: true,
  },
];

export default function Journey() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--border)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                Timeline
              </p>
              <h2 className="mt-2 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-[36px]">
                Experience
              </h2>
            </div>
            <p className="max-w-[380px] text-[14px] leading-[1.6] text-[var(--text-secondary)]">
              Milestones mapped from public GitHub activity between 2024 and
              2026.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12 border-l border-[var(--border)] pl-6 md:ml-36 md:pl-10">
          <div className="flex flex-col gap-8">
            {items.map((item, idx) => (
              <Reveal key={item.period} delay={idx * 0.05}>
                <article className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-2 h-2 w-2 rounded-full border md:-left-[45px] ${
                      item.isCurrent
                        ? "border-[var(--accent)] bg-[var(--accent)]"
                        : "border-[var(--border-hover)] bg-[var(--bg)]"
                    }`}
                  />

                  <div className="mb-2 flex items-center gap-2 md:absolute md:-left-48 md:top-0.5 md:mb-0 md:w-32 md:flex-col md:items-end md:gap-0.5 md:text-right">
                    <span className="font-mono text-[13px] font-medium tabular-nums text-[var(--text-primary)]">
                      {item.period}
                    </span>
                    <span className="text-[12px] text-[var(--text-muted)]">
                      {item.label}
                    </span>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[18px] font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      {item.isCurrent && (
                        <span className="font-mono text-[12px] text-[var(--accent)]">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-[620px] text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-2.5 py-1 text-[12px] text-[var(--text-secondary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
