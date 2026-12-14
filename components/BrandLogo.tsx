"use client";

import React, { useState } from "react";
import { PORTFOLIO_PROFILE } from "@/lib/portfolio-data";

interface BrandLogoProps {
  variant?: "navbar" | "hero";
}

export function BrandLogo({ variant = "navbar" }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (variant === "hero") {
    return (
      <div className="inline-flex items-center gap-3.5">
        {!imgError ? (
          <div className="overflow-hidden rounded-xl border border-obsidian-border bg-[#EBEAE6] p-0.5 shadow-sm transition-colors dark:border-[#3A3731] dark:ring-1 dark:ring-white/10">
            <img
              src="/logo.png"
              alt={`${PORTFOLIO_PROFILE.monogram} — ${PORTFOLIO_PROFILE.fullName}`}
              width={96}
              height={96}
              decoding="async"
              onError={() => setImgError(true)}
              className="h-20 w-20 rounded-[10px] object-contain dark:brightness-[0.95] sm:h-24 sm:w-24"
            />
          </div>
        ) : (
          <div className="inline-flex items-center gap-2.5 rounded-xl border border-obsidian-border bg-[#EBEAE6] px-4 py-2.5 text-[#141414] shadow-sm dark:border-[#3A3731]">
            <span className="font-serif text-xl font-semibold tracking-tight">
              {PORTFOLIO_PROFILE.monogram}
            </span>
            <span className="h-4 w-px bg-[#141414]/25" />
            <span className="font-serif text-xs uppercase tracking-[0.22em]">
              {PORTFOLIO_PROFILE.fullName}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      {!imgError ? (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-obsidian-border bg-[#EBEAE6] p-0.5 shadow-sm transition-colors group-hover:border-accent-emerald dark:border-[#3A3731] dark:ring-1 dark:ring-white/10">
          <img
            src="/logo.png"
            alt={`${PORTFOLIO_PROFILE.monogram} — ${PORTFOLIO_PROFILE.fullName}`}
            width={40}
            height={40}
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full rounded-[6px] object-contain dark:brightness-[0.95]"
          />
        </span>
      ) : (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-obsidian-border bg-[#EBEAE6] font-serif text-xs font-semibold tracking-wider text-[#141414] transition-colors group-hover:border-accent-emerald">
          {PORTFOLIO_PROFILE.monogram}
        </span>
      )}
      <span className="hidden font-serif text-lg font-medium tracking-tight text-ink-primary sm:inline-block">
        {PORTFOLIO_PROFILE.fullName}
      </span>
    </span>
  );
}
