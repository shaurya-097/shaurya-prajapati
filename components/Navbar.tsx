"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { PORTFOLIO_PROFILE, type DisciplineId } from "@/lib/portfolio-data";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenHire: (presetService?: string) => void;
  onOpenRoom?: (roomId: DisciplineId) => void;
}

interface StudioNavLink {
  label: string;
  href: string;
  roomId?: DisciplineId;
}

const STUDIO_NAV_LINKS: StudioNavLink[] = [
  { label: "Home", href: "#" },
  { label: "Web Dev", href: "#work", roomId: "web-dev" },
  { label: "Design", href: "#work", roomId: "ui-ux" },
  { label: "Apps", href: "#work", roomId: "mvp-saas" },
  { label: "Marketing", href: "#work", roomId: "brand-creatives" },
  { label: "Hardware", href: "#work", roomId: "hardware-iot" },
  { label: "R&D", href: "#work", roomId: "future-rd" },
  { label: "Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenHire, onOpenRoom }: NavbarProps) {
  const [istClock, setIstClock] = useState<string>("--:-- IST");
  const [istDate, setIstDate] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const timeStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        const dateStr = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "short",
        }).format(now);
        setIstClock(`${timeStr} IST`);
        setIstDate(dateStr);
      } catch {
        setIstClock("IST");
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: StudioNavLink
  ) => {
    if (link.roomId && onOpenRoom) {
      e.preventDefault();
      onOpenRoom(link.roomId);
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-obsidian-border bg-obsidian/95"
          : "border-obsidian-border/70 bg-obsidian/90"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Custom Brand Logo (/logo.png) with Clean Monogram Fallback */}
        <a
          href="#"
          className="group flex shrink-0 items-center focus:outline-none"
          aria-label="Back to top"
        >
          <BrandLogo variant="navbar" />
        </a>

        {/* Center: Clean Studio Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {STUDIO_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link)}
              className="text-xs font-medium tracking-wide text-ink-secondary transition-colors hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Live IST Clock + Date + Hanging Pull-Cord Toggle + Inquire CTA */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 font-mono text-[11px] text-ink-secondary md:flex">
            {istDate && <span className="text-ink-muted">{istDate} ·</span>}
            <span className="tabular-nums text-ink-primary">{istClock}</span>
          </div>

          <div className="hidden self-start pt-0 md:block">
            <ThemeToggle variant="cord" />
          </div>

          <button
            type="button"
            onClick={() => onOpenHire()}
            className="group hidden items-center gap-1.5 rounded-full bg-ink-primary px-4 py-1.5 text-xs font-medium text-obsidian transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <span>Inquire</span>
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </button>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle compact />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-card text-ink-primary"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-obsidian-border bg-obsidian lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              <div className="mb-2 flex items-center justify-between border-b border-obsidian-border pb-3 font-mono text-[11px] text-ink-secondary">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" />
                  {PORTFOLIO_PROFILE.availability}
                </span>
                <span className="tabular-nums">
                  {istDate ? `${istDate} · ` : ""}
                  {istClock}
                </span>
              </div>

              {STUDIO_NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-2 flex items-center justify-between border-t border-obsidian-border pt-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Theme
                </span>
                <ThemeToggle />
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenHire();
                }}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-ink-primary px-4 py-2.5 text-xs font-medium text-obsidian"
              >
                <span>Inquire</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
