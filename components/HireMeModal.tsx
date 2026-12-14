"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Copy, Mail, X } from "lucide-react";
import { HIRE_OPTIONS, PORTFOLIO_PROFILE } from "@/lib/portfolio-data";

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

type Currency = "INR" | "USD";

const stepSlideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 24 : -24,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -24 : 24,
    opacity: 0,
  }),
};

export function HireMeModal({
  isOpen,
  onClose,
  initialService,
}: HireMeModalProps) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Website / Web App",
  ]);
  const [currency, setCurrency] = useState<Currency>("INR");
  const [budget, setBudget] = useState<string>(HIRE_OPTIONS.budgets.INR[1]);
  const [timeline, setTimeline] = useState<string>(HIRE_OPTIONS.timelines[0]);
  const [clientType, setClientType] = useState<string>(
    HIRE_OPTIONS.clientTypes[0]
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brief, setBrief] = useState("");
  const [copiedToast, setCopiedToast] = useState(false);

  useEffect(() => {
    if (isOpen && initialService) {
      setSelectedServices([initialService]);
    }
  }, [isOpen, initialService]);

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

  const goToStep = (nextStep: number) => {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  };

  const handleCurrencyChange = (nextCurrency: Currency) => {
    setCurrency(nextCurrency);
    setBudget(HIRE_OPTIONS.budgets[nextCurrency][1]);
  };

  const toggleService = (service: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(service)) {
        return prev.length > 1 ? prev.filter((s) => s !== service) : prev;
      }
      return [...prev, service];
    });
  };

  const summaryText = useMemo(() => {
    const serviceList = selectedServices.join(", ");
    return [
      `Project Inquiry for ${PORTFOLIO_PROFILE.fullName}`,
      `----------------------------------------`,
      `What I need built: ${serviceList}`,
      `Budget (${currency}): ${budget}`,
      `Target Start: ${timeline}`,
      `Client Type: ${clientType}`,
      ``,
      `Contact Details:`,
      `Name: ${name || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
      `WhatsApp / Phone: ${phone || "Not provided"}`,
      ``,
      `Project Brief:`,
      `${brief || "No extra notes provided."}`,
    ].join("\n");
  }, [
    selectedServices,
    currency,
    budget,
    timeline,
    clientType,
    name,
    email,
    phone,
    brief,
  ]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedServices.join(" + ")} (${budget})`
    );
    const body = encodeURIComponent(summaryText);
    return `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
  }, [selectedServices, budget, summaryText]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    } catch {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setDirection(1);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hire-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/55"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-card shadow-card-glass"
          >
            {/* Top Hairline Progress */}
            <div className="h-[2px] w-full bg-obsidian-elevated">
              <motion.div
                animate={{ width: `${(step / 5) * 100}%` }}
                transition={{ duration: 0.3 }}
                className="h-full bg-accent-emerald"
              />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between border-b border-obsidian-border px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                <span className="text-accent-cyan">0{step} / 05</span>
                <span className="text-ink-muted">Project Inquiry</span>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close inquiry modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-obsidian-border text-ink-secondary transition-colors hover:border-ink-primary/35 hover:text-ink-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step Content */}
            <div className="flex-1 overflow-x-hidden overflow-y-auto px-6 py-7">
              <AnimatePresence mode="wait" custom={direction}>
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    custom={direction}
                    variants={stepSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                  >
                    <h2
                      id="hire-modal-title"
                      className="font-serif text-3xl font-normal tracking-tight text-ink-primary"
                    >
                      What do you need built?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Select one or more disciplines for your brief.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {HIRE_OPTIONS.services.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                              active
                                ? "border-accent-emerald bg-accent-emerald text-accent-contrast"
                                : "border-obsidian-border bg-obsidian-elevated/60 text-ink-secondary hover:border-ink-primary/30 hover:text-ink-primary"
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                            <span>{service}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    custom={direction}
                    variants={stepSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2
                        id="hire-modal-title"
                        className="font-serif text-3xl font-normal tracking-tight text-ink-primary"
                      >
                        What&apos;s your budget?
                      </h2>

                      <div className="inline-flex rounded-full border border-obsidian-border bg-obsidian-elevated/80 p-1">
                        {(["INR", "USD"] as const).map((curr) => (
                          <button
                            key={curr}
                            type="button"
                            onClick={() => handleCurrencyChange(curr)}
                            className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                              currency === curr
                                ? "bg-accent-emerald text-accent-contrast"
                                : "text-ink-secondary hover:text-ink-primary"
                            }`}
                          >
                            {curr === "INR" ? "INR ₹" : "USD $"}
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Choose a range aligned with your target scope.
                    </p>

                    <div className="mt-6 grid gap-3">
                      {HIRE_OPTIONS.budgets[currency].map((range) => {
                        const active = budget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setBudget(range)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                              active
                                ? "border-accent-emerald bg-accent-emerald/10 text-ink-primary"
                                : "border-obsidian-border bg-obsidian-elevated/40 text-ink-secondary hover:border-ink-primary/25 hover:text-ink-primary"
                            }`}
                          >
                            <span>{range}</span>
                            {active && (
                              <Check className="h-4 w-4 text-accent-emerald" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    custom={direction}
                    variants={stepSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                  >
                    <h2
                      id="hire-modal-title"
                      className="font-serif text-3xl font-normal tracking-tight text-ink-primary"
                    >
                      When do you want to start?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Helps align sprint scheduling with your launch window.
                    </p>

                    <div className="mt-6 grid gap-3">
                      {HIRE_OPTIONS.timelines.map((option) => {
                        const active = timeline === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTimeline(option)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                              active
                                ? "border-accent-emerald bg-accent-emerald/10 text-ink-primary"
                                : "border-obsidian-border bg-obsidian-elevated/40 text-ink-secondary hover:border-ink-primary/25 hover:text-ink-primary"
                            }`}
                          >
                            <span>{option}</span>
                            {active && (
                              <Check className="h-4 w-4 text-accent-emerald" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    custom={direction}
                    variants={stepSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                  >
                    <h2
                      id="hire-modal-title"
                      className="font-serif text-3xl font-normal tracking-tight text-ink-primary"
                    >
                      Who is this for?
                    </h2>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      Let me know the context so I can tailor the approach.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {HIRE_OPTIONS.clientTypes.map((type) => {
                        const active = clientType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setClientType(type)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                              active
                                ? "border-accent-emerald bg-accent-emerald/10 text-ink-primary"
                                : "border-obsidian-border bg-obsidian-elevated/40 text-ink-secondary hover:border-ink-primary/25 hover:text-ink-primary"
                            }`}
                          >
                            <span>{type}</span>
                            {active && (
                              <Check className="h-4 w-4 text-accent-emerald" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div
                    key="step-5"
                    custom={direction}
                    variants={stepSlideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div>
                      <h2
                        id="hire-modal-title"
                        className="font-serif text-3xl font-normal tracking-tight text-ink-primary"
                      >
                        Your details &amp; brief
                      </h2>
                      <p className="mt-1 text-sm text-ink-secondary">
                        Compose via email or copy your formatted summary.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="hire-name"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                        >
                          Name
                        </label>
                        <input
                          id="hire-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent-emerald focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="hire-email"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                        >
                          Email
                        </label>
                        <input
                          id="hire-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent-emerald focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="hire-phone"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                      >
                        WhatsApp / Phone
                      </label>
                      <input
                        id="hire-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent-emerald focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hire-brief"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                      >
                        Project Brief
                      </label>
                      <textarea
                        id="hire-brief"
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Describe what you're building, goals, or reference links..."
                        className="w-full resize-none rounded-xl border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent-emerald focus:outline-none"
                      />
                    </div>

                    <div className="rounded-xl border border-obsidian-border bg-obsidian-elevated/60 p-3 font-mono text-[11px] text-ink-secondary">
                      <span className="text-accent-cyan">Summary:</span>{" "}
                      {selectedServices.join(", ")} · {budget} · {timeline} ·{" "}
                      {clientType}
                    </div>

                    <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                      <a
                        href={mailtoHref}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent-emerald px-5 py-3 text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Pre-filled Email</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-obsidian-border bg-obsidian-elevated/60 px-5 py-3 text-xs font-medium text-ink-primary transition-colors hover:border-ink-primary/35"
                      >
                        {copiedToast ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-accent-emerald" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Summary</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {copiedToast && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mx-6 mb-3 flex items-center justify-center gap-2 rounded-xl border border-accent-emerald/35 bg-accent-emerald/10 px-4 py-2 font-mono text-[11px] text-accent-emerald"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Inquiry summary copied to clipboard.</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-obsidian-border bg-obsidian-elevated/40 px-6 py-4">
              <button
                type="button"
                onClick={() => goToStep(Math.max(1, step - 1))}
                disabled={step === 1}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>

              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <button
                    key={dot}
                    type="button"
                    aria-label={`Go to step ${dot}`}
                    onClick={() => goToStep(dot)}
                    className={`h-1.5 rounded-full transition-all ${
                      dot === step
                        ? "w-5 bg-accent-emerald"
                        : dot < step
                          ? "w-1.5 bg-accent-emerald/50"
                          : "w-1.5 bg-obsidian-border"
                    }`}
                  />
                ))}
              </div>

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => goToStep(Math.min(5, step + 1))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink-primary px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:bg-accent-emerald hover:text-accent-contrast"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-full border border-obsidian-border px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:text-ink-primary"
                >
                  Done
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
