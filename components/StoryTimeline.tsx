"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { STORY_MILESTONES } from "@/lib/portfolio-data";

export function StoryTimeline() {
  const prefersReduced = useReducedMotion() ?? false;
  const [selectedId, setSelectedId] = useState<string>(STORY_MILESTONES[0].id);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="story"
      className="border-b border-obsidian-border py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              03 / CHRONOLOGY
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight text-ink-primary sm:text-5xl">
              An archival <em className="italic text-accent-emerald">record</em>{" "}
              of the craft
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            From computer science foundations to shipping real-time telemetry
            applications and client-ready digital systems.
          </p>
        </motion.div>

        {/* Scroll-linked Vertical Hairline Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Hairline base rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3.5 top-4 w-px bg-obsidian-border sm:left-5"
          />

          {/* Scroll-linked olive/sage fill */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? undefined : { scaleY }}
            className="absolute bottom-4 left-3.5 top-4 w-px origin-top bg-accent-emerald sm:left-5"
          />

          <div className="space-y-6">
            {STORY_MILESTONES.map((item, idx) => {
              const isSelected = selectedId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  onClick={() => setSelectedId(item.id)}
                  className="relative pl-10 sm:pl-14"
                >
                  {/* Milestone Hairline Marker */}
                  <span
                    className={`absolute left-[10px] top-8 h-2.5 w-2.5 rounded-full border transition-colors sm:left-[16px] ${
                      isSelected || item.isCurrent
                        ? "border-accent-emerald bg-accent-emerald"
                        : "border-ink-muted bg-obsidian"
                    }`}
                  />

                  <div
                    className={`cursor-pointer rounded-2xl border p-6 transition-colors sm:p-7 ${
                      isSelected
                        ? "border-ink-muted/60 bg-obsidian-card shadow-card-glass"
                        : "border-obsidian-border bg-obsidian-card/60 hover:border-ink-muted/40"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-obsidian-border pb-4">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-accent-cyan">
                        {item.id === "education" && (
                          <GraduationCap className="h-3.5 w-3.5" />
                        )}
                        {item.period}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        {item.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-medium tracking-tight text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>

                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {item.highlights.map((hl) => (
                        <div
                          key={hl}
                          className="flex items-start gap-2.5 border-t border-obsidian-border/70 pt-2.5 text-xs leading-relaxed text-ink-secondary"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-emerald" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
