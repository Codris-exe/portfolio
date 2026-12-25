"use client";

import { Reveal } from "./Reveal";

const skillCategories = [
  {
    index: "01",
    title: "Languages",
    description: "Primary languages across systems, backend, and web repositories.",
    skills: ["Java", "TypeScript", "C++", "C", "Python", "JavaScript", "Kotlin"],
  },
  {
    index: "02",
    title: "Web & backend",
    description: "Full-stack interfaces, REST APIs, and browser extensions.",
    skills: ["Next.js", "React", "Node.js", "FastAPI", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    index: "03",
    title: "Game & desktop",
    description: "Game servers, native desktop tools, and computer vision.",
    skills: ["Minestom", "JavaFX", "JNA", "Unreal Engine", "Unity", "MediaPipe"],
  },
  {
    index: "04",
    title: "Data & tooling",
    description: "Databases, build pipelines, and deployment platforms.",
    skills: ["MongoDB", "MySQL", "SQLite", "Redis", "Apache Maven", "Docker", "Git"],
  },
];

export default function Skills() {
  return (
    <section id="about" className="border-b border-[var(--border)] py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                Stack
              </p>
              <h2 className="mt-2 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-[36px]">
                Core technologies
              </h2>
            </div>
            <p className="max-w-[380px] text-[14px] leading-[1.6] text-[var(--text-secondary)]">
              Derived directly from active repositories and my GitHub stack.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.title} delay={idx * 0.05}>
              <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-[16px] font-medium text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                    {category.index}
                  </span>
                </div>
                <p className="mt-2 text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                  {category.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-3 py-1.5 text-[13px] text-[var(--text-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
