"use client";

import React from "react";
import { ArrowRight, ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/lib/portfolio-data";

interface FooterProps {
  onOpenHire: (presetService?: string) => void;
}

export function Footer({ onOpenHire }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Quiet Editorial Closing Statement */}
        <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-8 shadow-card-glass sm:p-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                {PORTFOLIO_PROFILE.availability}
              </p>

              <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-ink-primary sm:text-5xl">
                Need something built?{" "}
                <em className="italic text-accent-emerald">
                  Let&apos;s make it happen.
                </em>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Open to select web apps, design systems, and rapid MVP builds.
                Share your scope via the 5-step brief or reach out directly.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenHire()}
                className="group inline-flex items-center gap-2 rounded-full bg-accent-emerald px-7 py-3.5 text-xs font-medium tracking-wide text-accent-contrast transition-opacity hover:opacity-90"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Meta Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-obsidian-border pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-medium text-ink-primary">
              {PORTFOLIO_PROFILE.fullName}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
              © {new Date().getFullYear()} · {PORTFOLIO_PROFILE.city}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {PORTFOLIO_PROFILE.githubUrl.trim() && (
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border px-3.5 py-1.5 text-xs text-ink-secondary transition-colors hover:border-ink-primary/35 hover:text-ink-primary"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border px-3.5 py-1.5 text-xs text-ink-secondary transition-colors hover:border-ink-primary/35 hover:text-ink-primary"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border px-3.5 py-1.5 text-xs text-ink-secondary transition-colors hover:border-accent-emerald hover:text-accent-emerald"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian-card px-3.5 py-1.5 font-mono text-[11px] text-ink-primary transition-colors hover:border-ink-primary/35"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
