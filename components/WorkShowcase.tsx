"use client";

import React from "react";
import { FEATURED_PROJECTS, type CaseStudyProject } from "@/lib/portfolio-data";
import { HangingWireGallery } from "./HangingWireGallery";

interface WorkShowcaseProps {
  onSelectProject: (project: CaseStudyProject) => void;
}

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  return (
    <section
      id="work-archive"
      className="border-b border-obsidian-border py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <HangingWireGallery
          projects={FEATURED_PROJECTS}
          onSelectProject={onSelectProject}
        />
      </div>
    </section>
  );
}
