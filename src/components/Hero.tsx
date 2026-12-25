"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-[var(--border)] pt-16"
    >
      {/* Calm hero background scene blending into slate-ink */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/hero-workbench.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #0b0d14 0%, #0b0d14 42%, rgba(11,13,20,0.65) 72%, rgba(11,13,20,0.35) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,13,20,0.6) 0%, transparent 25%, transparent 72%, #0b0d14 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-6 py-24 md:px-8 md:py-32">
        <div className="max-w-[600px]">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mb-6 flex items-center gap-2 text-[13px] text-[var(--text-secondary)]"
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>Building C++ systems and full-stack software</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE }}
            className="text-[40px] leading-[1.06] font-medium tracking-[-0.03em] text-[var(--text-primary)] sm:text-[56px] md:text-[64px]"
          >
            Game systems, backends, and web software
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            className="mt-6 max-w-[520px] text-[17px] leading-[1.6] font-normal text-[var(--text-secondary)] md:text-[18px]"
          >
            I&apos;m Rishab Gupta. I build game interaction systems in C++ and
            Unreal Engine, networked Java backends, and fast web tools with
            Next.js.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 text-[14px] font-medium text-[var(--bg-deep)] transition-colors duration-150 hover:bg-white"
            >
              <span>View work</span>
              <ArrowDownRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href="https://github.com/Codris-exe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)]/80 px-5 text-[14px] font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-hover)] hover:bg-[var(--surface-raised)]"
            >
              <span>GitHub</span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="text-[var(--text-muted)]"
              />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE }}
            className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-[var(--border)] pt-6"
          >
            <div>
              <dt className="text-[12px] text-[var(--text-muted)]">
                Public repos
              </dt>
              <dd className="mt-1 font-mono text-[20px] font-medium tabular-nums text-[var(--text-primary)]">
                15
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[var(--text-muted)]">
                On GitHub since
              </dt>
              <dd className="mt-1 font-mono text-[20px] font-medium tabular-nums text-[var(--text-primary)]">
                2024
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[var(--text-muted)]">Contact</dt>
              <dd className="mt-1 text-[14px] text-[var(--text-secondary)]">
                <a
                  href="mailto:rishab1928@outlook.com"
                  className="transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  rishab1928@outlook.com
                </a>
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
