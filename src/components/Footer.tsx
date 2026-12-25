"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "./Reveal";

const socials = [
  { name: "GitHub", href: "https://github.com/Codris-exe" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rishab-gupta-91028b374",
  },
  { name: "Instagram", href: "https://www.instagram.com/lifewrishu/" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--bg)] py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div className="max-w-[520px]">
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                Contact
              </p>
              <h2 className="mt-2 text-[32px] leading-[1.12] font-medium tracking-[-0.02em] text-[var(--text-primary)] md:text-[44px]">
                Let&apos;s work together
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                If you have a project in mind or want to talk about game
                systems, C++ backends, or web engineering, send a note.
              </p>
              <div className="mt-8">
                <a
                  href="mailto:rishab1928@outlook.com"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 text-[14px] font-medium text-[var(--bg-deep)] transition-colors duration-150 hover:bg-white"
                >
                  <Mail size={16} strokeWidth={1.5} />
                  <span>rishab1928@outlook.com</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <p className="font-mono text-[12px] text-[var(--text-muted)]">
                Elsewhere
              </p>
              <ul className="flex flex-col gap-2">
                {socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                    >
                      <span>{social.name}</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.5}
                        className="text-[var(--text-muted)]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-[13px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
            <p className="tabular-nums">© 2026 Rishab Gupta</p>
            <p>Game systems &amp; web engineering</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
