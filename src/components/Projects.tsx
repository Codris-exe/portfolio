"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    num: "01",
    title: "3D RPG Engine",
    category: "C++ · Unreal Engine · Systems",
    link: "https://github.com/Codris-exe/RPGGame",
    image: "/project_rpg.png",
  },
  {
    num: "02",
    title: "Smart Link Hub",
    category: "Full stack · Next.js · Performance",
    link: "https://github.com/Codris-exe/Smart-Link-Hub-Generator",
    image: "/project_smart_link_hub.png",
  },
  {
    num: "03",
    title: "Fake Link Detector",
    category: "JavaScript · ML · Security",
    link: "https://github.com/Codris-exe/FakeLinkDetector",
    image: "/project_db.png",
  },
  {
    num: "04",
    title: "Hypixel SkyBlock",
    category: "Java · Systems migration · Game logic",
    link: "https://github.com/Codris-exe/HypixelSkyBlock",
    image: "/project_sky_block.png",
  },
  {
    num: "05",
    title: "Hand Tracking AI",
    category: "Python · Computer vision · MediaPipe",
    link: "https://github.com/Codris-exe/HAND-TRACKING-GESTURE-2",
    image: "/project_hand.png",
  },
  {
    num: "06",
    title: "SheepWars Remake",
    category: "Java · Game networking",
    link: "https://github.com/Codris-exe/sheepwars",
    image: "/project_sheep_wars.png",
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
              href="https://github.com/Codris-exe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              <span>All repositories</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Reveal key={project.num} delay={idx * 0.04}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--surface-raised)]/60"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--bg-deep)]">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-80 saturate-[0.72] transition-[opacity,transform] duration-200 group-hover:opacity-100"
                  />
                  <div
                    className="absolute inset-0 bg-[var(--bg-deep)]/20 transition-opacity duration-200 group-hover:opacity-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
                        {project.num}
                      </span>
                      <h3 className="mt-1 text-[16px] font-medium text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-[var(--text-muted)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]"
                    />
                  </div>
                  <p className="mt-3 text-[13px] text-[var(--text-secondary)]">
                    {project.category}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
