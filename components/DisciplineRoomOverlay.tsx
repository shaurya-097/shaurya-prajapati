"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import {
  type CaseStudyProject,
  type DisciplineId,
  type ServiceDoor,
} from "@/lib/portfolio-data";

const HangingWireGallery = dynamic(
  () => import("./HangingWireGallery").then((mod) => mod.HangingWireGallery),
  { ssr: false }
);

export interface RoomTabMeta {
  id: DisciplineId;
  doorIndex: string;
  plaque: string;
  shortTab: string;
}

interface DisciplineRoomOverlayProps {
  activeRoomId: DisciplineId;
  activeDoorMeta: RoomTabMeta;
  activeService: ServiceDoor;
  roomTabs: RoomTabMeta[];
  roomProjects: CaseStudyProject[];
  prefersReduced: boolean;
  onWalkOut: () => void;
  onSwitchRoom: (roomId: DisciplineId) => void;
  onSelectService: (presetService: string) => void;
  onSelectProject: (project: CaseStudyProject) => void;
}

const STATIC_MOTES = [
  { id: 1, left: "12%", top: "22%", size: 3 },
  { id: 2, left: "34%", top: "68%", size: 2.5 },
  { id: 3, left: "66%", top: "30%", size: 3 },
  { id: 4, left: "86%", top: "66%", size: 2.5 },
];

export function DisciplineRoomOverlay({
  activeRoomId,
  activeDoorMeta,
  activeService,
  roomTabs,
  roomProjects,
  prefersReduced,
  onWalkOut,
  onSwitchRoom,
  onSelectService,
  onSelectProject,
}: DisciplineRoomOverlayProps) {
  return (
    <motion.div
      key={`room-${activeRoomId}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${activeService.title} Room`}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 h-[100dvh] overflow-y-auto overflow-x-clip bg-obsidian text-ink-primary"
    >
      {/* Warm architectural room lighting */}
      <div
        aria-hidden="true"
        className="bg-studio-light pointer-events-none fixed inset-0"
      />

      {/* Subtle Static Ambient Light Motes (zero infinite animation overhead) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {STATIC_MOTES.map((m) => (
          <span
            key={m.id}
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
            }}
            className="absolute rounded-full bg-accent-cyan/40"
          />
        ))}
      </div>

      {/* Sticky Room Header (crisp solid/translucent editorial bar without blur thrashing) */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.06 }}
        className="sticky top-0 z-30 border-b border-obsidian-border bg-obsidian/95"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onWalkOut}
              className="inline-flex items-center gap-2 rounded-full border border-obsidian-border bg-obsidian-card px-4 py-1.5 font-mono text-xs font-medium text-ink-primary transition-colors hover:border-ink-primary/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Walk Back Out to Doors</span>
            </button>

            <span className="hidden rounded-full border border-accent-cyan/35 bg-accent-cyan/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-cyan sm:inline-block">
              ROOM {activeDoorMeta.doorIndex} {"{"{"//"}"}"} {activeDoorMeta.plaque}
            </span>
          </div>

          {/* Quick Room Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {roomTabs.map((tab) => {
              const active = tab.id === activeRoomId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSwitchRoom(tab.id)}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-accent-emerald bg-accent-emerald text-accent-contrast"
                      : "border-obsidian-border bg-obsidian-card text-ink-secondary hover:border-ink-primary/30 hover:text-ink-primary"
                  }`}
                >
                  {tab.shortTab}
                </button>
              );
            })}

            <button
              type="button"
              onClick={onWalkOut}
              aria-label="Exit room"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-obsidian-border bg-obsidian-card text-ink-secondary hover:text-ink-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Inside Room Content */}
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.08 }}
          className="grid gap-8 border-b border-obsidian-border pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-cyan">
              ROOM {activeDoorMeta.doorIndex} {"{"{"//"}"}"} {activeDoorMeta.plaque} ·{" "}
              {activeService.turnaround}
            </span>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-ink-primary sm:text-5xl">
              {activeService.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {activeService.shortDesc}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeService.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-obsidian-border bg-obsidian-card px-3 py-1 font-mono text-[11px] text-ink-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-obsidian-border bg-obsidian-card p-5 shadow-card-glass lg:col-span-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              Inside This Discipline
            </p>
            <ul className="space-y-2">
              {activeService.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-primary sm:text-sm"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-emerald" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Interactive Hanging Wire & 3D Flip Project Frames */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.14 }}
          className="py-10"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-medium text-ink-primary sm:text-3xl">
              Gallery Wire — {activeService.title}
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              0{roomProjects.length} PROJECTS
            </span>
          </div>

          <HangingWireGallery
            projects={roomProjects}
            onSelectProject={onSelectProject}
          />
        </motion.div>

        {/* Room Bottom Bar CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="mt-4 flex flex-col items-start justify-between gap-6 rounded-2xl border border-obsidian-border bg-obsidian-card p-6 shadow-card-glass sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent-cyan">
              COMMISSION THIS CRAFT
            </p>
            <h3 className="mt-1 font-serif text-2xl font-normal text-ink-primary sm:text-3xl">
              Ready to build in {activeService.title}?
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onSelectService(activeService.hirePreset)}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent-emerald px-6 py-3 text-xs font-medium tracking-wide text-accent-contrast transition-opacity hover:opacity-90"
          >
            <span>Inquire about {activeService.title}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
