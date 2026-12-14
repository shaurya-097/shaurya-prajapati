"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Mail,
  MapPin,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { ABILITY_CARD_DATA, PORTFOLIO_PROFILE } from "@/lib/portfolio-data";

interface AbilityCard3DProps {
  onOpenHire?: () => void;
}

const SPARKLE_PARTICLES = [
  { id: 1, left: "14%", top: "18%", size: 3 },
  { id: 2, left: "84%", top: "22%", size: 2.5 },
  { id: 3, left: "20%", top: "74%", size: 2.5 },
  { id: 4, left: "86%", top: "68%", size: 3 },
];

export function AbilityCard3D({ onOpenHire }: AbilityCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);
  const [flipFlashKey, setFlipFlashKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const mailtoHref = `mailto:${PORTFOLIO_PROFILE.email}?subject=Project%20Inquiry%20%E2%80%94%20Shaurya%20Prajapati`;

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springX = useSpring(pointerX, { stiffness: 200, damping: 24, mass: 0.4 });
  const springY = useSpring(pointerY, { stiffness: 200, damping: 24, mass: 0.4 });

  const rotateX = useTransform(springY, [0, 1], [9, -9]);
  const rotateY = useTransform(springX, [0, 1], [-9, 9]);

  const sheenX = useTransform(springX, [0, 1], [0, 100]);
  const sheenY = useTransform(springY, [0, 1], [0, 100]);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.18), rgba(212, 175, 55, 0.12) 26%, transparent 50%)`;

  const tiltEnabled = isFinePointer && !prefersReduced;

  const updatePointer = (clientX: number, clientY: number) => {
    if (!tiltEnabled) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const ry = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    pointerX.set(rx);
    pointerY.set(ry);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updatePointer(e.clientX, e.clientY);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
    setFlipFlashKey((k) => k + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <div className="group/card relative mx-auto w-full max-w-[430px]">
      {/* Subtle Gold, Amber & Cyan Outer Border Rim (static + hover brighten, zero infinite loop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[1.5px] rounded-[18px] bg-gradient-to-tr from-[#D4AF37]/65 via-amber-400/35 to-cyan-400/55 opacity-60 transition-opacity duration-300 group-hover/card:opacity-95"
      />

      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={
          isFlipped
            ? "Ability Card back view showing tools and workflow. Click to flip to front."
            : "Ability Card front view showing core strengths. Click to flip to tools and philosophy."
        }
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        className="perspective-1200 group relative cursor-pointer select-none rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <motion.div
          style={
            !tiltEnabled
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          className="preserve-3d relative"
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
            className="preserve-3d relative min-h-[610px] w-full sm:min-h-[590px]"
          >
            {/* FRONT FACE — CHAMAKTU HOLOGRAPHIC CARD */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-obsidian-card p-6 shadow-card-glass transition-colors group-hover:border-[#D4AF37]/80"
            >
              {/* Subtle linen texture */}
              <div
                aria-hidden="true"
                className="bg-archival-linen pointer-events-none absolute inset-0 opacity-70"
              />

              {/* Interactive Diagonal Light Sweep on Hover / Flip */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ x: isHovered ? "230%" : "-130%" }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              )}

              {/* Metallic Sheen Flash on Flip */}
              <AnimatePresence>
                {flipFlashKey > 0 && !prefersReduced && (
                  <motion.div
                    key={`flash-front-${flipFlashKey}`}
                    aria-hidden="true"
                    initial={{ opacity: 0.65 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-amber-200/35 via-white/45 to-cyan-200/30"
                  />
                )}
              </AnimatePresence>

              {/* Static Luminous Gold Micro-Accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {SPARKLE_PARTICLES.map((p) => (
                  <span
                    key={p.id}
                    style={{
                      left: p.left,
                      top: p.top,
                      width: p.size,
                      height: p.size,
                    }}
                    className="absolute rounded-full bg-[#F3E5AB]/70"
                  />
                ))}
              </div>

              {/* Real-time Mouse-Tracking Glow Gradient */}
              {tiltEnabled && (
                <motion.div
                  aria-hidden="true"
                  style={{ background: sheenBackground }}
                  animate={{ opacity: isHovered ? 1 : 0.25 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute inset-0"
                />
              )}

              {/* Top Monograph Header */}
              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-obsidian-border pb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B88928] dark:text-[#F3E5AB]">
                    <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {ABILITY_CARD_DATA.edition}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
                    <RotateCw className="h-3 w-3 transition-transform duration-300 group-hover:rotate-90" />
                    Flip Card
                  </span>
                </div>

                {/* Identity + Summary */}
                <div className="mt-4 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-obsidian-elevated font-serif text-sm font-semibold tracking-wider text-ink-primary shadow-sm">
                    {PORTFOLIO_PROFILE.monogram}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-xl font-medium tracking-tight text-ink-primary">
                      {PORTFOLIO_PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[10.5px] text-accent-emerald">
                      {PORTFOLIO_PROFILE.roleTitle}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  {ABILITY_CARD_DATA.summary}
                </p>
              </div>

              {/* 6 Animated Glowing Skill Bars */}
              <div className="relative z-10 my-3.5 space-y-2.5 border-y border-obsidian-border py-3.5">
                {ABILITY_CARD_DATA.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="group/row rounded-lg px-2 py-1 transition-colors hover:bg-obsidian-elevated/70"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="font-mono text-[9.5px] text-ink-muted">
                          0{idx + 1}
                        </span>
                        <span className="truncate font-medium text-ink-primary">
                          {stat.label}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-[#B88928] tabular-nums dark:text-[#F3E5AB]">
                        {stat.value}
                        <span className="text-ink-muted">/100</span>
                      </span>
                    </div>

                    <div className="relative mt-1.5 h-2 w-full overflow-hidden rounded-full border border-obsidian-border/80 bg-obsidian-elevated">
                      <motion.div
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${stat.value}%` }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: prefersReduced ? 0 : 0.8,
                          delay: prefersReduced ? 0 : 0.08 + idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-amber-500 via-[#D4AF37] to-cyan-400"
                      />
                    </div>

                    {stat.detail && (
                      <p className="mt-1 truncate font-mono text-[9.5px] text-ink-muted transition-colors group-hover/row:text-ink-secondary">
                        {stat.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Front Interactive Sparkling Email Bar + Footer */}
              <div className="relative z-10 space-y-2.5">
                <div className="relative flex flex-wrap items-center justify-between gap-2 overflow-hidden rounded-xl border border-[#D4AF37]/50 bg-obsidian-elevated/90 px-3 py-1.5 shadow-sm">
                  <a
                    href={mailtoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-[44px] min-w-0 items-center gap-1.5 font-mono text-[11px] font-medium text-ink-primary transition-colors hover:text-[#B88928] dark:hover:text-[#F3E5AB]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                    <span className="truncate">{PORTFOLIO_PROFILE.email}</span>
                  </a>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-obsidian-border bg-obsidian-card px-3 font-mono text-[10px] font-medium text-ink-secondary transition-colors hover:border-[#D4AF37]/60 hover:text-ink-primary"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-accent-emerald" />
                          <span className="text-accent-emerald">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    {onOpenHire && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenHire();
                        }}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-accent-emerald px-3.5 font-mono text-[10px] font-medium text-accent-contrast transition-opacity hover:opacity-90"
                      >
                        <span>Hire Me</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <span>Tilt to inspect · Click card to flip</span>
                  <span className="text-[#B88928] dark:text-[#F3E5AB]">
                    ED. 2026
                  </span>
                </div>
              </div>
            </div>

            {/* BACK FACE — TOOLS, WORKFLOW & SPARKLING CONTACT */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-obsidian-card p-6 shadow-card-glass"
            >
              <div
                aria-hidden="true"
                className="bg-archival-linen pointer-events-none absolute inset-0 opacity-70"
              />

              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ x: isHovered ? "230%" : "-130%" }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
              )}

              <AnimatePresence>
                {flipFlashKey > 0 && !prefersReduced && (
                  <motion.div
                    key={`flash-back-${flipFlashKey}`}
                    aria-hidden="true"
                    initial={{ opacity: 0.65 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-amber-200/35 via-white/45 to-cyan-200/30"
                  />
                )}
              </AnimatePresence>

              {tiltEnabled && (
                <motion.div
                  aria-hidden="true"
                  style={{ background: sheenBackground }}
                  animate={{ opacity: isHovered ? 0.95 : 0.2 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute inset-0"
                />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-obsidian-border pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    TOOLS &amp; PHILOSOPHY
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-cyan">
                    <RotateCw className="h-3 w-3" />
                    VERSO
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-normal italic text-ink-primary">
                  How I Build &amp; Ship
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {ABILITY_CARD_DATA.summary}
                </p>

                {/* 10 Tools & Workflow Pills */}
                <div className="mt-5">
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                    Core Tools &amp; Workflows
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {ABILITY_CARD_DATA.coreStack.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-obsidian-border bg-obsidian-elevated/80 px-3 py-1 font-mono text-[10.5px] text-ink-primary transition-colors hover:border-[#D4AF37]/60 hover:text-[#B88928] dark:hover:text-[#F3E5AB]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="mt-5 flex items-center gap-2 border-t border-obsidian-border pt-4 text-xs text-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-cyan" />
                  <span>{PORTFOLIO_PROFILE.city}</span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    · IST (UTC+5:30)
                  </span>
                </div>
              </div>

              <div className="relative z-10 space-y-3">
                {/* Direct Sparkling Email Row + Copy Pill */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#D4AF37]/50 bg-obsidian-elevated/90 px-3 py-1.5 shadow-sm">
                  <a
                    href={mailtoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-[44px] min-w-0 items-center gap-1.5 font-mono text-[11px] font-medium text-ink-primary transition-colors hover:text-[#B88928] dark:hover:text-[#F3E5AB]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                    <span className="truncate">{PORTFOLIO_PROFILE.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full border border-obsidian-border bg-obsidian-card px-3 font-mono text-[10px] font-medium text-ink-secondary transition-colors hover:border-[#D4AF37]/60 hover:text-ink-primary"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-accent-emerald" />
                        <span className="text-accent-emerald">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Action Buttons */}
                <div
                  className={
                    PORTFOLIO_PROFILE.githubUrl.trim() || onOpenHire
                      ? "grid grid-cols-2 gap-2.5"
                      : "grid grid-cols-1"
                  }
                >
                  {PORTFOLIO_PROFILE.githubUrl.trim() && (
                    <a
                      href={PORTFOLIO_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-obsidian-border bg-obsidian-elevated/70 px-3 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-ink-primary/40"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}

                  <a
                    href={mailtoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent-emerald px-3 py-2.5 text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email {PORTFOLIO_PROFILE.monogram}</span>
                  </a>

                  {onOpenHire && !PORTFOLIO_PROFILE.githubUrl.trim() && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenHire();
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian-elevated/80 px-3 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-[#D4AF37]/60"
                    >
                      <span>Hire Me</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-obsidian-border pt-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <span>Click to return</span>
                  <span className="text-accent-emerald">REMOTE-FIRST</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Interactive Flip Pill */}
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={handleFlip}
          aria-pressed={isFlipped}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-obsidian-card px-5 py-2 font-mono text-[11px] uppercase tracking-wider text-ink-primary shadow-sm transition-colors hover:border-[#D4AF37]"
        >
          <RotateCw className="h-3 w-3 text-[#D4AF37]" />
          <span>
            {isFlipped ? "View Core Strengths ↻" : "Flip Card ↻"}
          </span>
        </button>
      </div>
    </div>
  );
}
