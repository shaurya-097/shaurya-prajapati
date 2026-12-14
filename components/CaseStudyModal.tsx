"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Film, Github, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { type CaseStudyProject } from "@/lib/portfolio-data";

function CaseStudyVideoPreview({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playRequested, setPlayRequested] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const safePlay = useCallback(async () => {
    const vid = videoRef.current;
    if (!vid) return;
    try {
      await vid.play();
      setIsPlaying(true);
    } catch (err) {
      setIsPlaying(false);
      if (err instanceof DOMException && err.name === "NotSupportedError") {
        setVideoError(true);
      }
    }
  }, []);

  useEffect(() => {
    setVideoError(false);
    setPlayRequested(false);
    setIsPlaying(false);
  }, [src]);

  const handleStartReel = async () => {
    setPlayRequested(true);
    try {
      const res = await fetch(src, { method: "HEAD" });
      const contentType = res.headers.get("content-type") || "";
      if (!res.ok || (contentType && !contentType.startsWith("video/"))) {
        setVideoError(true);
        return;
      }
    } catch {
      setVideoError(true);
      return;
    }
    await safePlay();
  };

  const togglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (!playRequested) {
      await handleStartReel();
      return;
    }
    if (vid.paused) {
      await safePlay();
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-obsidian-border bg-obsidian-elevated">
      <div className="flex items-center justify-between border-b border-obsidian-border px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <Film className="h-3 w-3 text-accent-cyan" />
          7s Showcase Reel
        </span>
        {!videoError && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void togglePlay()}
              className="inline-flex items-center gap-1 rounded-full border border-obsidian-border bg-obsidian-card px-2.5 py-0.5 text-[10px] text-ink-primary hover:border-ink-primary/40"
            >
              {isPlaying ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>
            {playRequested && (
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-1 rounded-full border border-obsidian-border bg-obsidian-card px-2.5 py-0.5 text-[10px] text-ink-primary hover:border-ink-primary/40"
              >
                {isMuted ? <VolumeX className="h-2.5 w-2.5" /> : <Volume2 className="h-2.5 w-2.5" />}
                <span>{isMuted ? "Unmute" : "Sound On"}</span>
              </button>
            )}
          </div>
        )}
      </div>
      <div className="relative aspect-video w-full bg-obsidian-elevated">
        {!videoError ? (
          <>
            <video
              ref={videoRef}
              src={src}
              muted={isMuted}
              loop
              playsInline
              preload={playRequested ? "metadata" : "none"}
              onError={() => {
                setIsPlaying(false);
                setVideoError(true);
              }}
              className="h-full w-full object-cover"
            />
            {!playRequested && (
              <button
                type="button"
                onClick={() => void handleStartReel()}
                className="bg-archival-linen absolute inset-0 flex flex-col items-center justify-center gap-2 bg-obsidian-elevated/95 p-5 text-center transition-colors hover:bg-obsidian-card"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-card shadow-sm">
                  <Play className="h-4 w-4 text-accent-cyan" />
                </span>
                <span className="font-serif text-lg font-medium text-ink-primary">
                  Play 7s Showcase Reel
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                  Click to load &amp; play preview
                </span>
              </button>
            )}
          </>
        ) : (
          <div className="relative flex h-full flex-col items-center justify-center overflow-hidden p-5 text-center">
            <div
              aria-hidden="true"
              className="bg-archival-linen pointer-events-none absolute inset-0 opacity-75"
            />
            <div className="relative z-10">
              <p className="font-serif text-lg font-medium text-ink-primary">
                Showcase Reel Slot Ready
              </p>
              <p className="mt-1 font-mono text-[10px] text-ink-secondary">
                Add <span className="text-ink-primary">public{src}</span> to
                enable automatic playback.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface CaseStudyModalProps {
  project: CaseStudyProject | null;
  onClose: () => void;
  onOpenHire: (presetService?: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onOpenHire,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55"
          />

          {/* Slide-over Monograph Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="relative z-10 flex h-full max-h-[100dvh] w-full max-w-2xl flex-col overflow-y-auto border-l border-obsidian-border bg-obsidian-card p-5 shadow-card-glass sm:p-10"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-obsidian-border pb-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-cyan">
                  {project.badge}
                </span>
                <h2
                  id="case-study-title"
                  className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-4xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-obsidian-border text-ink-secondary transition-colors hover:border-ink-primary/40 hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-6 grid grid-cols-3 gap-4 border-b border-obsidian-border pb-6">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-mono text-xs font-medium text-ink-primary sm:text-sm">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            {project.videoUrl && (
              <CaseStudyVideoPreview key={project.id} src={project.videoUrl} />
            )}

            {/* Case Study Sections */}
            <div className="mt-7 space-y-7">
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-cyan">
                  01 / The Problem
                </p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="border-t border-obsidian-border pt-6">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-cyan">
                  02 / Architecture &amp; Build
                </p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.caseStudy.architecture}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-obsidian-border bg-obsidian-elevated/70 px-3 py-0.5 font-mono text-[10px] text-ink-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-obsidian-border pt-6">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-cyan">
                  03 / Key Features
                </p>
                <ul className="space-y-2.5">
                  {project.caseStudy.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-primary"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-emerald" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated/60 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-emerald">
                  Outcome
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-primary">
                  {project.caseStudy.outcome}
                </p>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-obsidian-border pt-6">
              <div className="flex flex-wrap gap-3">
                {project.liveUrl.startsWith("http") && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent-emerald px-5 py-2.5 text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl.trim() && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-elevated/60 px-5 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-ink-primary/35"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenHire("Website / Web App");
                }}
                className="font-mono text-xs text-accent-emerald underline-offset-4 hover:underline"
              >
                Inquire about a similar build →
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
