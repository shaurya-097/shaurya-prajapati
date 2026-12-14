"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FEATURED_PROJECTS,
  SERVICE_DOORS,
  type CaseStudyProject,
  type DisciplineId,
  type ServiceDoor,
} from "@/lib/portfolio-data";

const DisciplineRoomOverlay = dynamic(
  () =>
    import("./DisciplineRoomOverlay").then((mod) => mod.DisciplineRoomOverlay),
  { ssr: false }
);

interface ServicesDoorsProps {
  activeRoomId: DisciplineId | null;
  onChangeRoom: (roomId: DisciplineId | null) => void;
  onSelectService: (presetService: string) => void;
  onSelectProject: (project: CaseStudyProject) => void;
  hasOverlayOpen?: boolean;
}

interface ArchDoorVisual {
  id: DisciplineId;
  doorIndex: string;
  plaque: string;
  shortTab: string;
  color: string;
  warmLight: string;
}

interface PortalRect {
  left: number;
  top: number;
  width: number;
  height: number;
  dx: number;
  dy: number;
}

type WalkPhase = "idle" | "swinging" | "zooming" | "inside" | "exiting";

const ARCH_DOORS: ArchDoorVisual[] = [
  {
    id: "web-dev",
    doorIndex: "01",
    plaque: "AI WEB PRODUCTS",
    shortTab: "Web & AI",
    color: "#22334D",
    warmLight:
      "radial-gradient(circle at 40% 30%, rgba(255, 232, 178, 0.98), rgba(244, 208, 140, 0.78) 52%, rgba(34, 51, 77, 0.3) 100%)",
  },
  {
    id: "ui-ux",
    doorIndex: "02",
    plaque: "INTERFACE DESIGN",
    shortTab: "Design",
    color: "#5E6E58",
    warmLight:
      "radial-gradient(circle at 40% 30%, rgba(255, 236, 188, 0.98), rgba(240, 214, 152, 0.78) 52%, rgba(94, 110, 88, 0.3) 100%)",
  },
  {
    id: "mvp-saas",
    doorIndex: "03",
    plaque: "APP & MICRO-SAAS",
    shortTab: "Apps",
    color: "#3B2838",
    warmLight:
      "radial-gradient(circle at 40% 30%, rgba(255, 228, 180, 0.98), rgba(238, 200, 145, 0.78) 52%, rgba(59, 40, 56, 0.3) 100%)",
  },
  {
    id: "brand-creatives",
    doorIndex: "04",
    plaque: "MARKETING & BRAND",
    shortTab: "Marketing",
    color: "#9A4E28",
    warmLight:
      "radial-gradient(circle at 40% 30%, rgba(255, 232, 182, 0.98), rgba(242, 202, 138, 0.78) 52%, rgba(154, 78, 40, 0.3) 100%)",
  },
  {
    id: "hardware-iot",
    doorIndex: "05",
    plaque: "HARDWARE & IOT",
    shortTab: "IoT",
    color: "#2C3A36",
    warmLight:
      "radial-gradient(circle at 40% 30%, rgba(255, 236, 188, 0.98), rgba(220, 224, 182, 0.78) 52%, rgba(44, 58, 54, 0.3) 100%)",
  },
  {
    id: "future-rd",
    doorIndex: "06",
    plaque: "FUTURE & R&D",
    shortTab: "R&D",
    color: "#27243A",
    warmLight:
      "radial-gradient(circle at 40% 30%, rgba(255, 232, 194, 0.98), rgba(226, 208, 240, 0.75) 52%, rgba(39, 36, 58, 0.3) 100%)",
  },
];

/**
 * Miniature lit doorway threshold + interior room silhouette
 * revealed behind the swinging door before stepping through.
 */
function DoorThresholdPreview({
  door,
  title,
}: {
  door: ArchDoorVisual;
  title: string;
}) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-t-[120px] border border-black/15 px-4 pb-6 pt-10 text-center shadow-inner"
      style={{ background: door.warmLight }}
    >
      {/* Volumetric Diagonal Light Rays (crisp gradient, zero blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-1/2 h-[120%] w-40 -translate-x-1/2 rotate-12 bg-gradient-to-b from-white/45 via-amber-100/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-1/3 h-[110%] w-24 -rotate-6 bg-gradient-to-b from-amber-50/35 via-transparent to-transparent"
      />

      {/* Miniature Room Interior Silhouette (Hanging Wire + Prints inside doorway) */}
      <div className="relative z-10 mt-2 w-full">
        <span className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-[#57534E]">
          ROOM {door.doorIndex}
        </span>

        {/* Tiny tension wire + 2 miniature hanging frame silhouettes */}
        <div className="relative mx-auto mt-3 flex w-full max-w-[165px] items-start justify-center gap-3 pt-2">
          <div className="absolute left-0 right-0 top-2 h-px bg-[#57534E]/45" />
          <div className="h-14 w-12 rounded-md border border-black/15 bg-white/75 p-1.5 shadow-sm">
            <div className="h-6 w-full rounded-sm bg-[#181816]/15" />
            <div className="mt-1.5 h-1.5 w-3/4 rounded bg-[#181816]/25" />
          </div>
          <div className="h-14 w-12 rounded-md border border-black/15 bg-white/75 p-1.5 shadow-sm">
            <div className="h-6 w-full rounded-sm bg-[#181816]/15" />
            <div className="mt-1.5 h-1.5 w-2/3 rounded bg-[#181816]/25" />
          </div>
        </div>
      </div>

      {/* Doorway Title & Enter Cue */}
      <div className="relative z-10 flex flex-col items-center gap-2 text-[#181816]">
        <p className="font-serif text-xl font-medium leading-tight">{title}</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#181816] px-3 py-1 font-mono text-[9.5px] font-medium text-[#F7F5F0] shadow-sm">
          <span>Step inside</span>
          <ArrowRight className="h-3 w-3" />
        </span>
      </div>

      {/* Floor light reflection strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-0 h-8 bg-gradient-to-t from-amber-100/60 to-transparent"
      />
    </div>
  );
}

export function ServicesDoors({
  activeRoomId,
  onChangeRoom,
  onSelectService,
  onSelectProject,
  hasOverlayOpen = false,
}: ServicesDoorsProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [hoveredDoorId, setHoveredDoorId] = useState<DisciplineId | null>(null);
  const [walkPhase, setWalkPhase] = useState<WalkPhase>("idle");
  const [targetDoorId, setTargetDoorId] = useState<DisciplineId | null>(null);
  const [portalRect, setPortalRect] = useState<PortalRect | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const doorRefs = useRef<Partial<Record<DisciplineId, HTMLDivElement | null>>>(
    {}
  );
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const serviceMap = new Map<DisciplineId, ServiceDoor>(
    SERVICE_DOORS.map((s) => [s.id, s])
  );

  // Lock body scroll when inside room or during walk-through
  useEffect(() => {
    if (!activeRoomId && walkPhase === "idle") return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeRoomId, walkPhase]);

  // Sync if opened directly from Navbar
  useEffect(() => {
    if (activeRoomId && walkPhase === "idle") {
      setTargetDoorId(activeRoomId);
      setWalkPhase("inside");
    } else if (!activeRoomId && walkPhase === "inside") {
      setWalkPhase("idle");
      setTargetDoorId(null);
    }
  }, [activeRoomId, walkPhase]);

  const handleWalkOut = React.useCallback(() => {
    if (walkPhase === "exiting") return;

    if (prefersReduced) {
      clearTimers();
      onChangeRoom(null);
      setWalkPhase("idle");
      setTargetDoorId(null);
      setPortalRect(null);
      return;
    }

    // Reverse exit: room zooms out back through doorway and door closes
    setWalkPhase("exiting");
    onChangeRoom(null);

    const t1 = window.setTimeout(() => {
      setWalkPhase("idle");
      setTargetDoorId(null);
      setPortalRect(null);
    }, 480);

    timersRef.current.push(t1);
  }, [walkPhase, prefersReduced, onChangeRoom]);

  // Escape key walks back out to doors when no higher modal is open
  useEffect(() => {
    if (!activeRoomId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !hasOverlayOpen) {
        handleWalkOut();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeRoomId, hasOverlayOpen, handleWalkOut]);

  const handleDoorClick = (doorId: DisciplineId) => {
    if (walkPhase !== "idle") return;

    if (prefersReduced) {
      setTargetDoorId(doorId);
      setWalkPhase("inside");
      onChangeRoom(doorId);
      return;
    }

    // Capture exact bounding box of the clicked doorway frame
    const el = doorRefs.current[doorId];
    if (el) {
      const r = el.getBoundingClientRect();
      const centerX = r.left + r.width / 2;
      const centerY = r.top + r.height / 2;
      setPortalRect({
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height,
        dx: window.innerWidth / 2 - centerX,
        dy: window.innerHeight / 2 - centerY,
      });
    }

    clearTimers();
    setTargetDoorId(doorId);

    // Step A (0ms - 450ms): Brass handle depresses & door leaf swings wide open (-108deg)
    setWalkPhase("swinging");

    // Step B (350ms - 900ms): Camera zooms directly through the open doorway
    const tZoom = window.setTimeout(() => {
      setWalkPhase("zooming");
    }, 350);

    // Step C (850ms+): Step inside the live animated discipline room
    const tInside = window.setTimeout(() => {
      setWalkPhase("inside");
      onChangeRoom(doorId);
    }, 860);

    timersRef.current.push(tZoom, tInside);
  };

  const activeDoorMeta = ARCH_DOORS.find((d) => d.id === activeRoomId);
  const activeService = activeRoomId ? serviceMap.get(activeRoomId) : undefined;
  const roomProjects = activeRoomId
    ? FEATURED_PROJECTS.filter((p) =>
        p.disciplines
          ? p.disciplines.includes(activeRoomId)
          : p.disciplineId === activeRoomId
      )
    : [];

  const portalDoorMeta = ARCH_DOORS.find((d) => d.id === targetDoorId);
  const portalService = targetDoorId ? serviceMap.get(targetDoorId) : undefined;

  return (
    <>
      <section
        id="work"
        className="relative overflow-hidden border-b border-obsidian-border py-24 sm:py-32"
      >
        {/* Scroll anchor alias for #skills */}
        <span id="skills" className="sr-only" aria-hidden="true" />

        {/* Overhead wall lighting */}
        <div
          aria-hidden="true"
          className="bg-studio-light pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="mb-16 text-center"
          >
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
              02 / STEP INSIDE MY WORK
            </p>
            <h2 className="font-serif text-[2.15rem] font-normal leading-[1.08] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
              Six doors,{" "}
              <em className="italic text-accent-emerald">six dedicated rooms</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary">
              Hover to peek behind a doorway. Click any door to turn the handle,
              swing it open, and walk straight inside that craft&apos;s room.
            </p>
          </motion.div>

          {/* 6 Realistic Arched Architectural Doors on Studio Floor */}
          <div className="relative pb-6">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {ARCH_DOORS.map((door) => {
                const service = serviceMap.get(door.id);
                if (!service) return null;

                const isHovered = isFinePointer && hoveredDoorId === door.id;
                const isTarget = targetDoorId === door.id;
                const isSwingingOrBeyond =
                  isTarget &&
                  (walkPhase === "swinging" ||
                    walkPhase === "zooming" ||
                    walkPhase === "inside");
                const isClosing = isTarget && walkPhase === "exiting";
                const showThreshold =
                  isHovered || isSwingingOrBeyond || isClosing;

                const doorRotateY = isSwingingOrBeyond
                  ? -108
                  : isClosing
                    ? 0
                    : isHovered
                      ? -22
                      : 0;
                const handleDepressed = isSwingingOrBeyond || isHovered;

                return (
                  <div
                    key={door.id}
                    onMouseEnter={() => {
                      if (isFinePointer && walkPhase === "idle") {
                        setHoveredDoorId(door.id);
                      }
                    }}
                    onMouseLeave={() =>
                      setHoveredDoorId((prev) =>
                        prev === door.id ? null : prev
                      )
                    }
                    onClick={() => handleDoorClick(door.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleDoorClick(door.id);
                      }
                    }}
                    aria-label={`Turn handle and walk into ${service.title} room`}
                    className="group relative mx-auto flex w-full max-w-[260px] cursor-pointer flex-col items-center rounded-t-[130px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-emerald"
                  >
                    {/* Overhead Wall Spotlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none -mb-2 h-4 w-36 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.45),transparent_70%)] transition-opacity duration-300 group-hover:opacity-100 dark:bg-[radial-gradient(ellipse_at_center,rgba(255,235,190,0.16),transparent_70%)]"
                    />

                    {/* Crisp Off-White Arched Door Frame (measured for camera walk-through) */}
                    <div
                      ref={(el) => {
                        doorRefs.current[door.id] = el;
                      }}
                      style={{ perspective: "1400px" }}
                      className="relative h-[395px] w-full rounded-t-[130px] border-[8px] border-b-0 border-[#F7F4EE] bg-[#EAE3D5] p-1 shadow-[0_20px_38px_-18px_rgba(0,0,0,0.28)] dark:border-[#2E2C27] dark:bg-[#191815]"
                    >
                      {/* Lit Architectural Doorway Threshold (mounted lazily on hover/open) */}
                      {showThreshold ? (
                        <DoorThresholdPreview door={door} title={service.title} />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="h-full w-full rounded-t-[120px] border border-black/15"
                          style={{ background: door.warmLight }}
                        />
                      )}

                      {/* 3D Swinging Fluted Arched Door Leaf */}
                      <motion.div
                        animate={{ rotateY: doorRotateY }}
                        transition={{
                          type: "spring",
                          stiffness: isSwingingOrBeyond ? 120 : 190,
                          damping: isSwingingOrBeyond ? 19 : 23,
                        }}
                        style={{
                          transformOrigin: "left center",
                          backgroundColor: door.color,
                        }}
                        className="preserve-3d door-fluted-surface absolute inset-1 z-20 flex flex-col items-center justify-between rounded-t-[120px] border border-black/25 px-4 pb-8 pt-16 shadow-[4px_0_20px_rgba(0,0,0,0.4)]"
                      >
                        {/* Inner arch molding */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3 rounded-t-[108px] border border-white/15"
                        />

                        {/* Brushed Gold Rectangular Nameplate */}
                        <div className="brass-plaque relative z-10 mt-6 w-full max-w-[168px] rounded-sm border border-[#7C5E24]/60 px-2.5 py-2 text-center shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
                          <span className="block font-mono text-[9.5px] font-semibold tracking-[0.15em] text-[#1A160D]">
                            {door.plaque}
                          </span>
                        </div>

                        {/* Middle Index & Animated 3D Brass Lever Handle */}
                        <div className="relative z-10 flex w-full items-center justify-between px-1">
                          <span className="font-mono text-[10px] tracking-widest text-white/45">
                            {door.doorIndex}
                          </span>

                          <div className="relative flex flex-col items-center">
                            <div className="brass-plaque flex h-9 w-3.5 items-center justify-center rounded-full border border-[#6E5019]/70 shadow-md">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#3A2B0E]" />
                            </div>
                            {/* Animated Turning Lever */}
                            <motion.div
                              animate={{ rotate: handleDepressed ? -22 : 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 18,
                              }}
                              style={{ transformOrigin: "right center" }}
                              className="brass-plaque absolute right-1 top-2.5 h-2 w-7 rounded-full border border-[#6E5019]/60 shadow-[0_2px_4px_rgba(0,0,0,0.45)]"
                            />
                          </div>
                        </div>

                        {/* Bottom Hover Peek Cue */}
                        <div className="relative z-10 flex h-7 w-full items-center justify-center rounded border border-white/10 bg-black/20">
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                            Click to enter →
                          </span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Floor Contact Shadow */}
                    <div
                      aria-hidden="true"
                      className="h-3 w-[94%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.22),transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.55),transparent_72%)]"
                    />
                  </div>
                );
              })}
            </div>

            {/* Studio Floor Horizon Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-0 right-0 h-px bg-obsidian-border"
            />
          </div>
        </div>
      </section>

      {/* STEP B: FIRST-PERSON CAMERA WALK-THROUGH ZOOM OVERLAY */}
      <AnimatePresence>
        {(walkPhase === "zooming" || walkPhase === "exiting") &&
          portalDoorMeta &&
          portalService && (
            <motion.div
              key="walkthrough-camera"
              aria-hidden="true"
              initial={{ opacity: walkPhase === "exiting" ? 1 : 0 }}
              animate={{ opacity: walkPhase === "exiting" ? 0 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
            >
              {/* Fast Solid Translucent Backdrop (avoids expensive per-frame backdrop-filter animation) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: walkPhase === "zooming" ? 0.92 : 0 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0 bg-[#F5E8CC] dark:bg-[#111110]"
              />

              {/* Zooming Portal Frame anchored at the clicked doorway's exact viewport coordinates */}
              {portalRect && (
                <motion.div
                  initial={
                    walkPhase === "zooming"
                      ? {
                          x: 0,
                          y: 0,
                          scale: 1,
                          opacity: 1,
                        }
                      : {
                          x: portalRect.dx,
                          y: portalRect.dy,
                          scale: 4.0,
                          opacity: 0.9,
                        }
                  }
                  animate={
                    walkPhase === "zooming"
                      ? {
                          x: portalRect.dx,
                          y: portalRect.dy,
                          scale: 4.0,
                          opacity: 1,
                        }
                      : {
                          x: 0,
                          y: 0,
                          scale: 1,
                          opacity: 0.4,
                        }
                  }
                  transition={{
                    duration: 0.52,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    position: "fixed",
                    left: portalRect.left,
                    top: portalRect.top,
                    width: portalRect.width,
                    height: portalRect.height,
                    transformOrigin: "50% 45%",
                  }}
                  className="rounded-t-[130px] border-[8px] border-b-0 border-[#F7F4EE] bg-[#EAE3D5] p-1 shadow-2xl dark:border-[#2E2C27] dark:bg-[#191815]"
                >
                  <DoorThresholdPreview
                    door={portalDoorMeta}
                    title={portalService.title}
                  />
                </motion.div>
              )}
            </motion.div>
          )}
      </AnimatePresence>

      {/* STEP C: LIVE ANIMATED DISCIPLINE ROOM VIEW (lazily loaded only when entered) */}
      <AnimatePresence>
        {walkPhase === "inside" &&
          activeRoomId &&
          activeDoorMeta &&
          activeService && (
            <DisciplineRoomOverlay
              activeRoomId={activeRoomId}
              activeDoorMeta={activeDoorMeta}
              activeService={activeService}
              roomTabs={ARCH_DOORS}
              roomProjects={roomProjects}
              prefersReduced={prefersReduced}
              onWalkOut={handleWalkOut}
              onSwitchRoom={(tabId) => {
                setTargetDoorId(tabId);
                onChangeRoom(tabId);
              }}
              onSelectService={onSelectService}
              onSelectProject={onSelectProject}
            />
          )}
      </AnimatePresence>
    </>
  );
}
