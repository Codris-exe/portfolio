"use client";

import { Reveal } from "./Reveal";

const skillCategories = [
  {
    index: "01",
    title: "Backend",
    description: "Systems logic, APIs, and low-level performance.",
    skills: ["Java", "Python", "Node.js", "C++"],
  },
  {
    index: "02",
    title: "Frontend",
    description: "Interfaces and responsive web applications.",
    skills: ["React", "HTML5", "CSS3", "JavaScript"],
  },
  {
    index: "03",
    title: "Database",
    description: "Relational and document data modeling.",
    skills: ["MySQL", "MongoDB"],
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
              Tools I use regularly across game engines, server backends, and
              web products.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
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
