"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    num: "01",
    title: "FlowState",
    subtitle: "Focus Forge",
    description:
      "Desktop distraction and productivity analyzer built with Java 21, JavaFX, Maven, and native OS integration via JNA.",
    stack: ["Java 21", "JavaFX", "JNA", "Maven"],
    repo: "https://github.com/Codris-exe/FlowState",
    year: "2026",
  },
  {
    num: "02",
    title: "Thermo Shelter 1",
    subtitle: "Passive thermal simulator",
    description:
      "Physics-based shelter thermal simulation platform combining real weather data, solar modeling, 3D visualization, and FastAPI analysis.",
    stack: ["TypeScript", "Next.js", "FastAPI", "Python"],
    repo: "https://github.com/Codris-exe/thermo-shelter-1",
    live: "https://tekathon-sand.vercel.app",
    year: "2026",
  },
  {
    num: "03",
    title: "Smart Link Hub",
    subtitle: "Advitiya 2026",
    description:
      "Dynamic link management platform with time, device, location, and click-based routing rules plus traffic analytics.",
    stack: ["TypeScript", "Next.js", "React", "MongoDB"],
    repo: "https://github.com/Codris-exe/Smart-Link-Hub-Generator",
    live: "https://smart-link-hub-generator-eight.vercel.app",
    year: "2026",
  },
  {
    num: "04",
    title: "Hypixel SkyBlock",
    subtitle: "Minecraft 1.8–1.21",
    description:
      "Non-Spigot recreation of Hypixel SkyBlock focused on a properly abstracted, modular, and scalable Java codebase.",
    stack: ["Java", "Game architecture", "Networking"],
    repo: "https://github.com/Codris-exe/HypixelSkyBlock",
    year: "2024–2026",
  },
  {
    num: "05",
    title: "SafeLink Scanner",
    subtitle: "Browser extension",
    description:
      "URL fraud and phishing detection extension featuring real-time tab scanning, homograph checks, and 0–100 risk scoring.",
    stack: ["JavaScript", "Web extension", "Security"],
    repo: "https://github.com/Codris-exe/FakeLinkDetector",
    year: "2025",
  },
  {
    num: "06",
    title: "SheepWars Remake",
    subtitle: "Minestom 1.21.4",
    description:
      "Remake of the Hypixel SheepWars minigame implemented from scratch on the lightweight Minestom server library.",
    stack: ["Java", "Minestom", "Multiplayer"],
    repo: "https://github.com/Codris-exe/sheepwars",
    year: "2025",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-[var(--border)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                Archive
              </p>
              <h2 className="mt-2 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-[36px]">
                Selected works
              </h2>
            </div>
            <a
              href="https://github.com/Codris-exe?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              <span>All 15 repositories</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Reveal key={project.num} delay={idx * 0.04}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-150 hover:border-[var(--border-hover)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                      {project.num}
                    </span>
                    <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[18px] font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[var(--text-muted)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-raised)] px-2 py-0.5 text-[12px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-4">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)]"
                    >
                      <span>Source</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
