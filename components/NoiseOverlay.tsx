"use client";

import React from "react";

/**
 * Lightweight static CSS micro-grain overlay with zero SVG filter or GPU shader overhead.
 */
export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 opacity-[0.035]"
      style={{
        backgroundImage:
          "radial-gradient(rgb(var(--ink-primary) / 0.55) 0.55px, transparent 0.55px), radial-gradient(rgb(var(--ink-primary) / 0.35) 0.55px, transparent 0.55px)",
        backgroundSize: "18px 18px",
        backgroundPosition: "0 0, 9px 9px",
      }}
    />
  );
}
