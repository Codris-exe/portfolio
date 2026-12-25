"use client";

import { Reveal } from "./Reveal";

const items = [
  {
    period: "2022",
    label: "Origins",
    title: "Systems discovery",
    desc: "Explored server-side logic and system abstraction in Java, building gameplay APIs and backend services.",
    skills: ["Java", "API engineering"],
  },
  {
    period: "2023",
    label: "Evolution",
    title: "3D engines & C++",
    desc: "Moved into lower-level systems with Unreal Engine, developing RPG mechanics and shader logic.",
    skills: ["C++", "Unreal Engine", "Game dev"],
  },
  {
    period: "2024",
    label: "Security",
    title: "ML & fraud detection",
    desc: "Built real-time link and fraud detection workflows using machine learning to protect web environments.",
    skills: ["Machine learning", "MLOps", "Security"],
  },
  {
    period: "Present",
    label: "Current focus",
    title: "C++ & full-stack engineering",
    desc: "Specializing in high-performance C++ architecture alongside scalable full-stack web software.",
    skills: ["C++ architecture", "Full stack", "Distributed systems"],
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
              From Java gameplay servers to C++ engines and full-stack web
              applications.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12 border-l border-[var(--border)] pl-6 md:ml-36 md:pl-10">
          <div className="flex flex-col gap-8">
            {items.map((item, idx) => (
              <Reveal key={item.period} delay={idx * 0.05}>
                <article className="relative">
                  {/* Spine dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-2 h-2 w-2 rounded-full border md:-left-[45px] ${
                      item.isCurrent
                        ? "border-[var(--accent)] bg-[var(--accent)]"
                        : "border-[var(--border-hover)] bg-[var(--bg)]"
                    }`}
                  />

                  {/* Desktop left-margin date */}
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
                    <p className="mt-2 max-w-[600px] text-[14px] leading-[1.6] text-[var(--text-secondary)]">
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
