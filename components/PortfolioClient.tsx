"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "framer-motion";
import {
  type CaseStudyProject,
  type DisciplineId,
} from "@/lib/portfolio-data";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { NoiseOverlay } from "./NoiseOverlay";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { ServicesDoors } from "./ServicesDoors";
import { StoryTimeline } from "./StoryTimeline";

const AbilityCardModal = dynamic(
  () => import("./AbilityCardModal").then((mod) => mod.AbilityCardModal),
  { ssr: false }
);

const CaseStudyModal = dynamic(
  () => import("./CaseStudyModal").then((mod) => mod.CaseStudyModal),
  { ssr: false }
);

const HireMeModal = dynamic(
  () => import("./HireMeModal").then((mod) => mod.HireMeModal),
  { ssr: false }
);

const ReelModal = dynamic(
  () => import("./ReelModal").then((mod) => mod.ReelModal),
  { ssr: false }
);

export function PortfolioClient() {
  const [hireOpen, setHireOpen] = useState(false);
  const [hireRequested, setHireRequested] = useState(false);

  const [abilityOpen, setAbilityOpen] = useState(false);
  const [abilityRequested, setAbilityRequested] = useState(false);

  const [reelOpen, setReelOpen] = useState(false);
  const [reelRequested, setReelRequested] = useState(false);

  const [caseStudyRequested, setCaseStudyRequested] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<DisciplineId | null>(null);
  const [presetService, setPresetService] = useState<string | undefined>(
    undefined
  );
  const [activeProject, setActiveProject] = useState<CaseStudyProject | null>(
    null
  );

  const handleOpenHire = (service?: string) => {
    setHireRequested(true);
    setPresetService(service);
    setHireOpen(true);
  };

  const handleOpenAbility = () => {
    setAbilityRequested(true);
    setAbilityOpen(true);
  };

  const handleOpenReel = () => {
    setReelRequested(true);
    setReelOpen(true);
  };

  const handleSelectProject = (project: CaseStudyProject) => {
    setCaseStudyRequested(true);
    setActiveProject(project);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-obsidian text-ink-primary">
        <NoiseOverlay />
        <ScrollProgressBar />
        <Navbar
          onOpenHire={handleOpenHire}
          onOpenRoom={(roomId) => setActiveRoomId(roomId)}
        />

        <main>
          <HeroSection
            onOpenHire={handleOpenHire}
            onOpenAbilityCard={handleOpenAbility}
            onOpenReel={handleOpenReel}
          />
          <ServicesDoors
            activeRoomId={activeRoomId}
            onChangeRoom={setActiveRoomId}
            onSelectService={handleOpenHire}
            onSelectProject={handleSelectProject}
            hasOverlayOpen={
              Boolean(activeProject) || hireOpen || abilityOpen || reelOpen
            }
          />
          <StoryTimeline />
        </main>

        <Footer onOpenHire={handleOpenHire} />

        {abilityRequested && (
          <AbilityCardModal
            isOpen={abilityOpen}
            onClose={() => setAbilityOpen(false)}
            onOpenHire={() => handleOpenHire()}
          />
        )}

        {reelRequested && (
          <ReelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
        )}

        {caseStudyRequested && (
          <CaseStudyModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onOpenHire={handleOpenHire}
          />
        )}

        {hireRequested && (
          <HireMeModal
            isOpen={hireOpen}
            onClose={() => setHireOpen(false)}
            initialService={presetService}
          />
        )}
      </div>
    </MotionConfig>
  );
}
