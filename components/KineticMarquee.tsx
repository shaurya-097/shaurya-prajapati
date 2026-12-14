"use client";

import React from "react";

const MARQUEE_ITEMS = [
  "WEB ARCHITECTURE",
  "INTERFACE DESIGN",
  "REALTIME APPS",
  "MICRO-SAAS",
  "INTERACTIVE PROTOTYPES",
  "NEXT.JS 15",
  "SUPABASE SYSTEMS",
  "60FPS MOTION",
];

function MarqueeTrack() {
  return (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {MARQUEE_ITEMS.map((item) => (
        <div key={item} className="flex items-center gap-6">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-ink-secondary sm:text-sm">
            {item}
          </span>
          <span className="text-sm text-accent-emerald" aria-hidden="true">
            ✦
          </span>
        </div>
      ))}
    </div>
  );
}

export function KineticMarquee() {
  return (
    <section
      aria-label="Capabilities Marquee"
      className="group relative overflow-hidden border-b border-obsidian-border bg-obsidian-card/70 py-4 backdrop-blur-md"
    >
      {/* Left and right fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-obsidian to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-obsidian to-transparent sm:w-28"
      />

      <div className="animate-marquee items-center">
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </section>
  );
}
