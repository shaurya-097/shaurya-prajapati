"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { ArrowDown, ArrowRight, ChevronDown, ChevronUp, Play, Sparkles } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/lib/portfolio-data";
import { BrandLogo } from "./BrandLogo";

interface HeroSectionProps {
  onOpenHire: (presetService?: string) => void;
  onOpenAbilityCard: () => void;
  onOpenReel: () => void;
}

const FLIP_ROLES = [
  { title: "AI Product Builder", sub: "AI-Assisted Builds · Rapid 0→1 Launches" },
  { title: "Interface Designer", sub: "Editorial Interfaces · User Journeys" },
  { title: "Creative Strategist", sub: "Brand Direction · Digital Marketing" },
  { title: "Product Analyst", sub: "Problem Solving · Systems & Feasibility" },
];

const SPIRAL_RINGS = Array.from({ length: 9 }, (_, i) => i);

export function HeroSection({
  onOpenHire,
  onOpenAbilityCard,
  onOpenReel,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [roleIndex, setRoleIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const padRef = useRef<HTMLDivElement>(null);
  const portraitFrameRef = useRef<HTMLDivElement>(null);
  const lastWheelAtRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const parallaxEnabled = isFinePointer && !prefersReduced;

  const portraitMouseX = useMotionValue(0);
  const portraitMouseY = useMotionValue(0);
  const smoothPortraitX = useSpring(portraitMouseX, { stiffness: 140, damping: 22 });
  const smoothPortraitY = useSpring(portraitMouseY, { stiffness: 140, damping: 22 });
  const imgParallaxX = useTransform(smoothPortraitX, [-0.5, 0.5], [-8, 8]);
  const imgParallaxY = useTransform(smoothPortraitY, [-0.5, 0.5], [-8, 8]);
  const badgeParallaxX = useTransform(smoothPortraitX, [-0.5, 0.5], [10, -10]);
  const badgeParallaxY = useTransform(smoothPortraitY, [-0.5, 0.5], [6, -6]);

  const stepRole = useCallback((delta: 1 | -1) => {
    setDirection(delta);
    setRoleIndex(
      (prev) => (prev + delta + FLIP_ROLES.length) % FLIP_ROLES.length
    );
  }, []);

  // Auto-advance every 3.5s only when visible, not hovered, and motion is allowed
  useEffect(() => {
    if (isHovered || prefersReduced) return;
    let timer: number | null = null;

    const start = () => {
      if (timer !== null || document.hidden) return;
      timer = window.setInterval(() => {
        stepRole(1);
      }, 3500);
    };

    const stop = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isHovered, prefersReduced, stepRole]);

  // Hover + Mouse Wheel page flipping (desktop fine-pointer only)
  useEffect(() => {
    const el = padRef.current;
    if (!el || !isFinePointer) return;

    const handleWheel = (e: WheelEvent) => {
      if (!isHovered) return;
      if (Math.abs(e.deltaY) < 4) return;
      e.preventDefault();

      const now = Date.now();
      if (now - lastWheelAtRef.current < 280) return;
      lastWheelAtRef.current = now;

      stepRole(e.deltaY > 0 ? 1 : -1);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isHovered, isFinePointer, stepRole]);

  // Vertical drag / swipe gesture handler
  const handlePanEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y < -22 || info.velocity.y < -220) {
      stepRole(1);
    } else if (info.offset.y > 22 || info.velocity.y > 220) {
      stepRole(-1);
    }
  };

  const activeRole = FLIP_ROLES[roleIndex];
  const underlyingRole =
    FLIP_ROLES[(roleIndex + 1) % FLIP_ROLES.length];

  return (
    <section className="relative overflow-hidden border-b border-obsidian-border pt-10 sm:pt-16">
      {/* Studio radial lighting */}
      <div
        aria-hidden="true"
        className="bg-studio-light pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN — Full-Sheet 3D Spiral Flip-Pad Role Switcher */}
          <div className="pb-12 sm:pb-16 lg:col-span-7">
            {/* Editorial Brand Logo Crest (/logo.png) */}
            <div className="mb-5">
              <BrandLogo variant="hero" />
            </div>

            {/* Eyebrow */}
            <div className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
              <span>AI Product Builder &amp; Creative Designer</span>
            </div>

            {/* Clean Stacked Headline */}
            <h1 className="font-serif text-[2.25rem] font-normal leading-[1.06] tracking-[-0.02em] text-ink-primary sm:text-5xl md:text-6xl lg:text-[4.1rem]">
              <span className="block">Hi, I&apos;m Shaurya.</span>
              <span className="mt-1 block text-ink-secondary">I am a</span>
            </h1>

            {/* Full-Sheet 3D Spiral-Bound Flip-Pad Widget */}
            <div
              ref={padRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative mt-7 max-w-md pt-3"
            >
              {/* Layered paper stack thickness underneath */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3.5 -bottom-3 h-10 rounded-2xl border border-obsidian-border bg-[#EFEAE1] shadow-sm dark:bg-[#161513]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-1.5 -bottom-1.5 h-10 rounded-2xl border border-obsidian-border bg-[#F5F1EA] shadow-sm dark:bg-[#191816]"
              />

              {/* Metallic Wire Spiral Binding Rings (stay fixed above top hinge) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-0 z-30 flex items-center justify-around px-6"
              >
                {SPIRAL_RINGS.map((ring) => (
                  <div key={ring} className="flex flex-col items-center">
                    <span className="block h-5 w-2.5 rounded-full border-[2.5px] border-[#9CA3AF] bg-gradient-to-b from-[#F3F4F6] via-[#9CA3AF] to-[#4B5563] shadow-sm dark:border-[#78716C] dark:from-[#E7E5E4] dark:to-[#44403C]" />
                    <span className="-mt-1.5 block h-2 w-2 rounded-full bg-obsidian/80 ring-1 ring-black/20" />
                  </div>
                ))}
              </div>

              {/* 3D Perspective Stage for Full-Sheet Paper Turn */}
              <div className="perspective-1200 relative h-[182px] w-full sm:h-[192px]">
                {/* Stationary Base Sheet Underneath (revealed as top sheet turns up) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-obsidian-border bg-[#F6F2EA] px-6 pb-5 pt-9 text-[#181816] shadow-inner sm:px-8 dark:bg-[#191815] dark:text-[#F3EFE6]"
                >
                  <div>
                    <p className="font-serif text-2xl font-medium tracking-tight opacity-60 sm:text-3xl md:text-4xl">
                      {underlyingRole.title}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[#57534E]/70 dark:text-[#A8A29E]/70">
                      {underlyingRole.sub}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#E3DDD2] pt-3 font-mono text-[10px] uppercase tracking-widest text-[#78716C]/70 dark:border-[#2B2925] dark:text-[#A8A29E]/70">
                    <span>Next sheet</span>
                    <span>
                      0{((roleIndex + 1) % FLIP_ROLES.length) + 1} / 0
                      {FLIP_ROLES.length}
                    </span>
                  </div>
                </div>

                {/* Full Turning Paper Page (rotateX 0 -> -180deg around top spiral hinge) */}
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  <motion.div
                    key={roleIndex}
                    custom={direction}
                    role="button"
                    tabIndex={0}
                    onClick={() => stepRole(1)}
                    onPanEnd={handlePanEnd}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
                        e.preventDefault();
                        stepRole(1);
                      } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        stepRole(-1);
                      }
                    }}
                    aria-label={`Role sheet ${roleIndex + 1} of ${FLIP_ROLES.length}: ${activeRole.title}. Click, scroll, or drag vertically to flip.`}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : direction === 1
                          ? { rotateX: 0, opacity: 1 }
                          : { rotateX: -175, opacity: 0.9 }
                    }
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : direction === 1
                          ? {
                              rotateX: -180,
                              opacity: 0,
                              transition: {
                                duration: 0.58,
                                ease: [0.32, 0.72, 0, 1],
                              },
                            }
                          : {
                              rotateX: 16,
                              opacity: 0,
                              transition: { duration: 0.28 },
                            }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 185,
                      damping: 22,
                      mass: 0.8,
                    }}
                    style={{ transformOrigin: "top center" }}
                    className="preserve-3d group absolute inset-0 z-10 cursor-pointer touch-pan-x select-none rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
                  >
                    {/* FRONT OF PAPER SHEET */}
                    <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-obsidian-border bg-[#FCFBF8] px-6 pb-5 pt-9 text-[#181816] shadow-card-glass sm:px-8 dark:bg-[#1E1D1A] dark:text-[#F3EFE6]">
                      {/* Subtle ruled notebook lines */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(120, 113, 108, 0.16) 28px)",
                        }}
                      />

                      <div className="relative z-10">
                        <p className="font-serif text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
                          {activeRole.title}
                        </p>
                        <p className="mt-1.5 font-mono text-xs text-[#57534E] dark:text-[#A8A29E]">
                          {activeRole.sub}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-[#E5DFD5] pt-3 font-mono text-[10px] uppercase tracking-widest text-[#78716C] dark:border-[#2E2C28] dark:text-[#A8A29E]">
                        <div className="flex items-center gap-2">
                          <span className="transition-colors group-hover:text-accent-emerald">
                            Click · Scroll · Drag
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <button
                              type="button"
                              aria-label="Previous role sheet"
                              onClick={(e) => {
                                e.stopPropagation();
                                stepRole(-1);
                              }}
                              className="rounded p-0.5 hover:bg-black/5 dark:hover:bg-white/10"
                            >
                              <ChevronUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next role sheet"
                              onClick={(e) => {
                                e.stopPropagation();
                                stepRole(1);
                              }}
                              className="rounded p-0.5 hover:bg-black/5 dark:hover:bg-white/10"
                            >
                              <ChevronDown className="h-3 w-3" />
                            </button>
                          </span>
                        </div>
                        <span className="font-semibold tabular-nums text-[#181816] dark:text-[#F3EFE6]">
                          0{roleIndex + 1} / 0{FLIP_ROLES.length}
                        </span>
                      </div>
                    </div>

                    {/* BACKSIDE OF PAPER SHEET (visible as page swings past -90deg) */}
                    <div
                      style={{ transform: "rotateX(180deg)" }}
                      className="backface-hidden absolute inset-0 rounded-2xl border border-obsidian-border bg-gradient-to-b from-[#DFD8CC] to-[#EDE7DC] shadow-inner dark:from-[#121210] dark:to-[#1C1B18]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Quiet Introduction */}
            <p className="mt-9 max-w-lg text-sm leading-relaxed text-ink-secondary sm:text-base">
              Blending interface design, creative direction, problem solving,
              AI-assisted development, and product analysis—turning ideas into
              fast, real-world products.
            </p>

            {/* Dual Crisp Pill CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenHire()}
                className="group inline-flex items-center gap-3 rounded-full bg-ink-primary py-2 pl-6 pr-2 text-xs font-medium tracking-wide text-obsidian transition-opacity hover:opacity-90"
              >
                <span>Hire me</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-obsidian text-ink-primary transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-ink-primary/25 bg-obsidian-card/80 px-6 py-3 text-xs font-medium tracking-wide text-ink-primary transition-colors hover:border-ink-primary"
              >
                <span>See my work</span>
              </a>

              <button
                type="button"
                onClick={onOpenReel}
                className="inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-elevated/80 px-4 py-3 font-mono text-[11px] font-medium text-ink-primary transition-colors hover:border-accent-cyan"
              >
                <Play className="h-3 w-3 text-accent-cyan" />
                <span>Watch 7s Reel</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN — Editorial Portrait Studio Frame + Parallax + Floating Badges */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div
              ref={portraitFrameRef}
              onPointerMove={(e) => {
                if (!parallaxEnabled || e.pointerType !== "mouse") return;
                const el = portraitFrameRef.current;
                if (!el) return;
                const r = el.getBoundingClientRect();
                portraitMouseX.set((e.clientX - r.left) / r.width - 0.5);
                portraitMouseY.set((e.clientY - r.top) / r.height - 0.5);
              }}
              onPointerLeave={() => {
                if (!parallaxEnabled) return;
                portraitMouseX.set(0);
                portraitMouseY.set(0);
              }}
              className="relative w-full max-w-[360px]"
            >
              {/* Soft floor shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 inset-x-4 h-5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.22),transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.55),transparent_72%)]"
              />

              {/* Warm Editorial Double-Arch Border Frame */}
              <div className="relative rounded-t-[186px] border border-b-0 border-[#C6A972]/45 p-1.5 shadow-card-glass">
                <div className="relative flex h-[395px] w-full flex-col justify-between overflow-hidden rounded-t-[180px] border border-b-0 border-obsidian-border bg-gradient-to-b from-obsidian-card via-obsidian-elevated to-obsidian-card">
                  {!portraitError ? (
                    <motion.div
                      style={
                        !parallaxEnabled
                          ? undefined
                          : { x: imgParallaxX, y: imgParallaxY }
                      }
                      className="relative h-full w-full overflow-hidden"
                    >
                      {/* Living Landscape Painting: gentle Ken Burns drift (GPU transform only) */}
                      <motion.img
                        src="/natural-painting.png"
                        alt="Golden-hour natural landscape oil painting"
                        decoding="async"
                        fetchPriority="high"
                        onError={() => setPortraitError(true)}
                        initial={{ scale: 1.01, x: "-1%", y: "0.5%" }}
                        animate={
                          prefersReduced
                            ? { scale: 1, x: "0%", y: "0%" }
                            : {
                                scale: [1.01, 1.06, 1.025, 1.01],
                                x: ["-1%", "1.2%", "-0.4%", "-1%"],
                                y: ["0.5%", "-1%", "0.7%", "0.5%"],
                              }
                        }
                        transition={
                          prefersReduced
                            ? undefined
                            : {
                                duration: 20,
                                repeat: Infinity,
                                repeatType: "mirror",
                                ease: "easeInOut",
                              }
                        }
                        className="h-full w-full object-cover object-center will-change-transform"
                      />

                      {/* Soft Golden-Hour Sunbeam / Breeze Shimmer Overlay */}
                      {!prefersReduced && (
                        <motion.div
                          aria-hidden="true"
                          animate={{
                            opacity: [0.22, 0.58, 0.22],
                            x: ["-5%", "5%", "-5%"],
                          }}
                          transition={{
                            duration: 11,
                            repeat: Infinity,
                            repeatType: "mirror",
                            ease: "easeInOut",
                          }}
                          style={{
                            background:
                              "linear-gradient(115deg, transparent 18%, rgba(255, 240, 195, 0.24) 48%, rgba(255, 224, 155, 0.08) 64%, transparent 82%)",
                          }}
                          className="pointer-events-none absolute -inset-4 will-change-transform"
                        />
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/65 via-obsidian/15 to-transparent"
                      />
                    </motion.div>
                  ) : (
                    <div className="relative flex h-full w-full flex-col justify-between p-6 pb-0">
                      <div
                        aria-hidden="true"
                        className="bg-archival-linen pointer-events-none absolute inset-0 opacity-75"
                      />

                      <div className="relative z-10 pt-5 text-center">
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                          STUDIO ARCHIVE // {PORTFOLIO_PROFILE.monogram}
                        </span>
                      </div>

                      <div className="relative z-10 mx-auto mt-auto flex flex-col items-center">
                        <svg
                          viewBox="0 0 240 270"
                          fill="none"
                          aria-label="Monochrome editorial portrait silhouette"
                          className="h-[275px] w-auto"
                        >
                          <circle
                            cx="120"
                            cy="108"
                            r="86"
                            className="stroke-obsidian-border"
                            strokeWidth="1"
                            strokeDasharray="3 4"
                          />
                          <path
                            d="M36 270 C40 205, 74 176, 120 176 C166 176, 200 205, 204 270 Z"
                            className="fill-ink-primary/90"
                          />
                          <path
                            d="M96 178 L120 214 L144 178"
                            className="stroke-obsidian-card"
                            strokeWidth="2.5"
                            fill="none"
                          />
                          <circle
                            cx="120"
                            cy="108"
                            r="44"
                            className="fill-ink-primary/90"
                          />
                          <text
                            x="120"
                            y="115"
                            textAnchor="middle"
                            className="fill-obsidian font-serif text-[22px] font-medium tracking-[0.14em]"
                          >
                            {PORTFOLIO_PROFILE.monogram}
                          </text>
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Floating Decorative Badge Overlay */}
              <motion.div
                style={
                  !parallaxEnabled
                    ? undefined
                    : { x: badgeParallaxX, y: badgeParallaxY }
                }
                className="pointer-events-none absolute -right-2 top-28 z-20 hidden rounded-full border border-[#D4AF37]/45 bg-obsidian-card/95 px-3 py-1.5 font-mono text-[10px] font-medium text-ink-primary shadow-md sm:inline-flex sm:items-center sm:gap-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                <span>AI &amp; PRODUCT SYSTEMS</span>
              </motion.div>

              {/* Floating Dark Pill Badge: "My ability card" */}
              <button
                type="button"
                onClick={onOpenAbilityCard}
                className="group absolute bottom-6 left-1/2 z-20 inline-flex min-h-[44px] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37]/45 bg-[#181816] px-5 py-2 font-mono text-[11px] font-medium text-[#F7F5F0] shadow-lg transition-transform hover:-translate-y-0.5 hover:scale-[1.03] dark:border-obsidian-border dark:bg-[#F3EFE6] dark:text-[#111110]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>My ability card</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Status Bar */}
      <div className="relative border-t border-obsidian-border bg-obsidian-card/90">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-2 px-4 py-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-secondary sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
            <span>AVAILABLE FOR WORK</span>
          </div>
          <div className="sm:text-center">
            <span>REMOTE-FIRST, WORLDWIDE</span>
          </div>
          <div className="sm:text-right">
            <a
              href="#skills"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink-primary"
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
