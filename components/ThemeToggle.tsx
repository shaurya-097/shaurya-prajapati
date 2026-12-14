"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  compact?: boolean;
  variant?: "pill" | "cord";
}

export function ThemeToggle({
  compact = false,
  variant = "pill",
}: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const [pulling, setPulling] = useState(false);
  const isDark = mounted && theme === "dark";

  const handleToggle = () => {
    setPulling(true);
    toggleTheme();
    setTimeout(() => setPulling(false), 320);
  };

  if (variant === "cord") {
    return (
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={handleToggle}
          aria-label={
            isDark ? "Pull cord for daylight mode" : "Pull cord for nocturne mode"
          }
          title={
            isDark
              ? "Pull cord: Switch to Warm Alabaster"
              : "Pull cord: Switch to Nocturne"
          }
          className="group relative flex flex-col items-center focus:outline-none"
        >
          {/* Hanging Cord Line */}
          <motion.span
            animate={{ height: pulling ? 20 : 12 }}
            transition={{ type: "spring", stiffness: 400, damping: 16 }}
            className="block w-px bg-ink-muted/70 transition-colors group-hover:bg-ink-primary"
          />
          {/* Brass / Stone Pull Bead */}
          <motion.span
            animate={{ y: pulling ? 4 : 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 15 }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-card shadow-sm transition-colors group-hover:border-accent-cyan"
          >
            {mounted && isDark ? (
              <Moon className="h-3.5 w-3.5 text-accent-cyan" />
            ) : (
              <Sun className="h-3.5 w-3.5 text-accent-cyan" />
            )}
          </motion.span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to daylight mode" : "Switch to nocturne mode"}
      title={isDark ? "Warm Alabaster Daylight" : "Nocturne Editorial"}
      className={`group relative inline-flex items-center justify-center rounded-full border border-obsidian-border bg-obsidian-card text-ink-secondary transition-colors hover:border-ink-primary/30 hover:text-ink-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-emerald ${
        compact ? "h-8 w-8" : "h-8 gap-2 px-3"
      }`}
    >
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {!mounted ? (
            <motion.span
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center"
            >
              <Sun className="h-3.5 w-3.5" />
            </motion.span>
          ) : isDark ? (
            <motion.span
              key="moon"
              initial={{ rotate: 45, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -45, scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center text-accent-cyan"
            >
              <Moon className="h-3.5 w-3.5" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 45, scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center text-accent-cyan"
            >
              <Sun className="h-3.5 w-3.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      {!compact && (
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
          {mounted ? (isDark ? "Nocturne" : "Daylight") : "Theme"}
        </span>
      )}
    </button>
  );
}
