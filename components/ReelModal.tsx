"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Film, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/lib/portfolio-data";

interface ReelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReelModal({ isOpen, onClose }: ReelModalProps) {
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
    if (!isOpen) return;

    setVideoError(false);
    setPlayRequested(false);
    setIsPlaying(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleStartReel = async () => {
    setPlayRequested(true);
    try {
      const res = await fetch(PORTFOLIO_PROFILE.introReelUrl, { method: "HEAD" });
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
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="7-second studio showcase reel"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70"
          />

          {/* Reel Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 250, damping: 24 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-card shadow-card-glass"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-obsidian-border px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                <Film className="h-3.5 w-3.5 text-accent-cyan" />
                <span>7s Studio Showcase Reel · {PORTFOLIO_PROFILE.monogram}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close reel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-obsidian-border text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Container */}
            <div className="relative aspect-video w-full bg-obsidian-elevated">
              {!videoError ? (
                <>
                  <video
                    ref={videoRef}
                    src={PORTFOLIO_PROFILE.introReelUrl}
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
                      className="bg-archival-linen absolute inset-0 flex flex-col items-center justify-center gap-3 bg-obsidian-elevated/95 p-8 text-center transition-colors hover:bg-obsidian-card"
                    >
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-card shadow-sm">
                        <Play className="h-5 w-5 text-accent-cyan" />
                      </span>
                      <span className="font-serif text-2xl font-medium text-ink-primary">
                        Play 7-Second Studio Reel
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                        Loads on demand · Click to start playback
                      </span>
                    </button>
                  )}

                  {/* Playback & Audio Controls */}
                  {playRequested && (
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => void togglePlay()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 px-3.5 py-1.5 font-mono text-[11px] text-white transition-colors hover:bg-black/95"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3 w-3" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" />
                            <span>Play</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 px-3.5 py-1.5 font-mono text-[11px] text-white transition-colors hover:bg-black/95"
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="h-3 w-3" />
                            <span>Unmute</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3 w-3" />
                            <span>Muted</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="relative flex h-full flex-col items-center justify-center overflow-hidden p-8 text-center">
                  <div
                    aria-hidden="true"
                    className="bg-archival-linen pointer-events-none absolute inset-0 opacity-75"
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-card">
                      <Film className="h-5 w-5 text-accent-cyan" />
                    </span>
                    <p className="font-serif text-2xl font-medium text-ink-primary">
                      7-Second Showcase Reel Slot Ready
                    </p>
                    <p className="mt-2 max-w-md font-mono text-xs leading-relaxed text-ink-secondary">
                      Drop your MP4 at{" "}
                      <span className="text-ink-primary">
                        public/intro-reel.mp4
                      </span>{" "}
                      to stream it automatically with loop and audio controls.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
