"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Film, Github, RotateCw } from "lucide-react";
import { type CaseStudyProject } from "@/lib/portfolio-data";

interface HangingWireGalleryProps {
  projects: CaseStudyProject[];
  onSelectProject: (project: CaseStudyProject) => void;
}

function PrintArtPreview({ project }: { project: CaseStudyProject }) {
  const [imgError, setImgError] = useState(false);
  const showScreenshot = Boolean(project.screenshot) && !imgError;

  if (showScreenshot) {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-obsidian-border bg-obsidian-elevated">
        <img
          src={project.screenshot}
          alt={project.title}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between font-mono text-[9.5px] text-white/95">
          <span className="rounded-full bg-black/75 px-2 py-0.5">
            {project.badge}
          </span>
          {project.year && (
            <span className="rounded-full bg-black/75 px-2 py-0.5">
              {project.year}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-xl border border-obsidian-border bg-obsidian-elevated p-4">
      <div
        aria-hidden="true"
        className="bg-archival-linen absolute inset-0 opacity-85"
      />
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
        <span className="rounded-full border border-obsidian-border bg-obsidian-card px-2.5 py-0.5 font-semibold text-accent-cyan">
          {project.badge}
        </span>
        {project.year && (
          <span className="text-ink-muted">{project.year}</span>
        )}
      </div>

      <div className="relative z-10 my-auto">
        <p className="line-clamp-2 font-serif text-xl font-medium leading-snug text-ink-primary">
          {project.title}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-obsidian-border pt-2 font-mono text-[9.5px] text-ink-secondary">
        <span>{project.metrics[0]?.label ?? "STACK"}</span>
        <span className="font-semibold text-accent-emerald">
          {project.metrics[0]?.value ?? project.tech[0]}
        </span>
      </div>
    </div>
  );
}

function HangingPrintCard({
  project,
  index,
  swayRotate,
  isFlipped,
  onToggleFlip,
  onOpenCaseStudy,
  dragMovedRef,
}: {
  project: CaseStudyProject;
  index: number;
  swayRotate: MotionValue<number>;
  isFlipped: boolean;
  onToggleFlip: () => void;
  onOpenCaseStudy: () => void;
  dragMovedRef: React.MutableRefObject<boolean>;
}) {
  const baseTilt = index % 2 === 0 ? -0.55 : 0.55;

  return (
    <motion.div
      style={{
        rotateZ: swayRotate,
        transformOrigin: "top center",
      }}
      initial={{ opacity: 0, y: 16, rotateZ: baseTilt }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative flex w-[min(82vw,345px)] shrink-0 flex-col items-center sm:w-[345px]"
    >
      {/* Walnut Wood & Brushed Brass Clothespin Clip */}
      <div
        aria-hidden="true"
        className="relative z-30 -mb-3 flex flex-col items-center"
      >
        <div className="h-4 w-5 rounded-t-sm border border-[#5A4228] bg-gradient-to-b from-[#8B6A43] to-[#5C4427] shadow-sm" />
        <div className="brass-plaque h-1.5 w-6 rounded-full border border-[#6E5019]/70 shadow" />
        <div className="h-3.5 w-5 rounded-b-sm border border-[#5A4228] bg-gradient-to-b from-[#6B5030] to-[#4A361E] shadow-md" />
      </div>

      {/* 3D Flipping Physical Print Frame */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => {
          if (dragMovedRef.current) return;
          onToggleFlip();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggleFlip();
          }
        }}
        aria-label={`${project.title} hanging print. Click to flip 180 degrees.`}
        className="perspective-1200 group w-full cursor-pointer select-none rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 170, damping: 21 }}
          className="preserve-3d relative min-h-[405px] w-full"
        >
          {/* FRONT OF PRINT */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-obsidian-border bg-obsidian-card p-5 shadow-card-glass transition-colors group-hover:border-accent-cyan/60">
            <div>
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider ${
                    project.badgeVariant === "live"
                      ? "border-accent-emerald/40 bg-accent-emerald/10 text-accent-emerald"
                      : "border-obsidian-border bg-obsidian-elevated text-ink-secondary"
                  }`}
                >
                  {project.badgeVariant === "live" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                  )}
                  {project.badge}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full border border-obsidian-border bg-obsidian-elevated px-2.5 py-0.5 font-mono text-[9.5px] text-ink-secondary transition-colors group-hover:border-accent-cyan/50 group-hover:text-ink-primary">
                  <RotateCw className="h-2.5 w-2.5 text-accent-cyan" />
                  Flip ↻
                </span>
              </div>

              <PrintArtPreview project={project} />

              <h3 className="mt-4 font-serif text-2xl font-medium leading-tight tracking-tight text-ink-primary">
                {project.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {project.tagline}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-obsidian-border pt-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              <div className="flex items-center gap-2">
                <span>EXHIBIT 0{index + 1}</span>
                {project.videoUrl && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/35 bg-accent-cyan/10 px-2 py-0.5 text-[9px] font-semibold text-accent-cyan">
                    <Film className="h-2.5 w-2.5" />
                    7s REEL
                  </span>
                )}
              </div>
              <span className="text-accent-emerald">Click frame to flip</span>
            </div>
          </div>

          {/* BACK OF PRINT */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-accent-cyan/50 bg-obsidian-card p-5 shadow-card-glass">
            <div
              aria-hidden="true"
              className="bg-archival-linen pointer-events-none absolute inset-0 rounded-2xl opacity-75"
            />

            <div className="relative z-10">
              <div className="mb-3 flex items-center justify-between border-b border-obsidian-border pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-cyan">
                  EXHIBIT DETAILS
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-secondary">
                  <RotateCw className="h-3 w-3 text-accent-cyan" />
                  FRONT
                </span>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Overview
              </p>
              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-ink-secondary">
                {project.caseStudy.problem}
              </p>

              <div className="mt-3.5 grid grid-cols-3 gap-2">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-obsidian-border bg-obsidian-elevated/80 p-2"
                  >
                    <p className="truncate font-mono text-[8.5px] uppercase text-ink-muted">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] font-semibold text-accent-emerald">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-obsidian-border bg-obsidian-elevated px-2.5 py-0.5 font-mono text-[9.5px] text-ink-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative z-10 space-y-2 border-t border-obsidian-border pt-3.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCaseStudy();
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-accent-emerald px-3 py-2 text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90"
                >
                  <span>View Full Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                {project.githubUrl.trim() && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} GitHub`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-elevated text-ink-primary hover:border-ink-primary/40"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {project.liveUrl.startsWith("http") && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian-elevated/70 py-1.5 font-mono text-[10px] font-medium text-ink-primary transition-colors hover:border-accent-emerald/50 hover:text-accent-emerald"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function HangingWireGallery({
  projects,
  onSelectProject,
}: HangingWireGalleryProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [isFinePointer, setIsFinePointer] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragInitialTrackXRef = useRef(0);
  const dragMovedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const rawX = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 100, damping: 22, mass: 0.5 });
  const xVelocity = useVelocity(smoothX);
  const rawSway = useTransform(xVelocity, [-1000, 0, 1000], [6.5, 0, -6.5]);
  const swayRotate = useSpring(rawSway, { stiffness: 150, damping: 14 });
  const zeroSway = useMotionValue(0);

  useEffect(() => {
    rawX.set(0);
    setFlippedIds({});
  }, [projects, rawX]);

  const getBounds = () => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return { minX: -90, maxX: 90 };
    const overflow = track.scrollWidth - stage.clientWidth;
    if (overflow <= 16) {
      return { minX: -48, maxX: 48 };
    }
    return { minX: -overflow - 24, maxX: 0 };
  };

  const clampX = (val: number) => {
    const { minX, maxX } = getBounds();
    return Math.max(minX, Math.min(maxX, val));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReduced || isDraggingRef.current) return;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const rect = stage.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const overflow = track.scrollWidth - stage.clientWidth;

    if (overflow > 16) {
      rawX.set(-(ratio * (overflow + 24)));
    } else {
      rawX.set((0.5 - ratio) * 76);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragInitialTrackXRef.current = rawX.get();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 7) {
      dragMovedRef.current = true;
    }
    rawX.set(clampX(dragInitialTrackXRef.current + dx));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setTimeout(() => {
      dragMovedRef.current = false;
    }, 60);
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
        Move cursor or drag horizontally to glide &amp; sway · Click any hanging
        print to flip 180°
      </p>

      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative cursor-grab touch-pan-y select-none overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-elevated/40 pb-8 pt-5 active:cursor-grabbing"
      >
        {/* Taut Horizontal Metallic Wire */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-6 z-20 flex items-center"
        >
          <span className="ml-3 h-2.5 w-2.5 rounded-full border border-[#5C4427] bg-[#C6A972] shadow-sm" />
          <div className="h-[2px] flex-1 bg-gradient-to-r from-[#8A857C] via-[#D4D0C8] to-[#8A857C] shadow-[0_2px_4px_rgba(0,0,0,0.2)] dark:from-[#44403C] dark:via-[#A8A29E] dark:to-[#44403C]" />
          <span className="mr-3 h-2.5 w-2.5 rounded-full border border-[#5C4427] bg-[#C6A972] shadow-sm" />
        </div>

        {/* Moving Gallery Track */}
        <motion.div
          ref={trackRef}
          style={{ x: smoothX }}
          className="mx-auto flex w-max items-start gap-8 px-6 sm:gap-12 sm:px-10"
        >
          {projects.map((project, idx) => (
            <HangingPrintCard
              key={project.id}
              project={project}
              index={idx}
              swayRotate={prefersReduced ? zeroSway : swayRotate}
              isFlipped={Boolean(flippedIds[project.id])}
              onToggleFlip={() => toggleFlip(project.id)}
              onOpenCaseStudy={() => onSelectProject(project)}
              dragMovedRef={dragMovedRef}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
