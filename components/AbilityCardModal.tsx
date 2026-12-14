"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { AbilityCard3D } from "./AbilityCard3D";

interface AbilityCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenHire?: () => void;
}

export function AbilityCardModal({
  isOpen,
  onClose,
  onOpenHire,
}: AbilityCardModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive 3D Ability Card"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65"
          />

          {/* Centered Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative z-10 max-h-[90dvh] w-full max-w-[430px] overflow-y-auto px-1 py-1"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                Interactive Ability Card
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ability card"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-black/75"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <AbilityCard3D
              onOpenHire={
                onOpenHire
                  ? () => {
                      onClose();
                      onOpenHire();
                    }
                  : undefined
              }
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
