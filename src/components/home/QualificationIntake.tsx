"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";
import { X, ArrowLeft, ArrowRight, ChevronRight, Check } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { btn } from "@/components/ui/section-heading";
import { computeTier } from "../../../convex/qualification";
import { BOOKING_URL } from "@/lib/seo";
import { trackOpenAILead } from "@/lib/openai-pixel";

const STEPS = [
  {
    key: "serviceInterest",
    title: "What type of problem are you solving?",
    subtitle: "Choose the area that best matches your project.",
    type: "tiles" as const,
    options: [
      "AI Integration",
      "Computer Vision",
      "Process Automation",
      "Agent Orchestration",
      "Data / ML Modeling",
      "Not Sure Yet",
    ],
  },
  {
    key: "projectMaturity",
    title: "Where are you in your project journey?",
    subtitle: "Be honest — it helps us calibrate the right engagement.",
    type: "tiles" as const,
    options: [
      "Just an idea",
      "Have a requirements doc",
      "PoC underway",
      "Production ready to scale",
      "Replacing an existing system",
    ],
  },
  {
    key: "budget",
    title: "What's your approximate budget?",
    subtitle: "Rough ranges are fine — no commitment required.",
    type: "tiles" as const,
    options: [
      "$0 – $5k",
      "$5k – $15k",
      "$15k – $50k",
      "$50k+",
      "Need help scoping",
    ],
  },
  {
    key: "timeline",
    title: "When do you want to start?",
    subtitle: "Timeline shapes how we staff and sequence the work.",
    type: "tiles" as const,
    options: [
      "ASAP",
      "1 – 3 months",
      "3 – 6 months",
      "6+ months",
      "Exploring options",
    ],
  },
  {
    key: "successCriteria",
    title: "Define success in measurable terms.",
    subtitle:
      "What does 'done' look like? Be specific: metrics, outcomes, thresholds.",
    type: "textarea" as const,
    placeholder:
      "e.g. Reduce manual review time by 70%, classify 10k images/day with >95% accuracy, automate 80% of our onboarding workflow...",
    minLength: 40,
  },
  {
    key: "biggestRisk",
    title: "What's your biggest risk or unknown?",
    subtitle: "What keeps you up at night about this project?",
    type: "textarea" as const,
    placeholder:
      "e.g. We don't have labeled training data, our team has no ML experience, we tried this before and it failed...",
    minLength: 20,
  },
] as const;

type StepKey = (typeof STEPS)[number]["key"];

interface Answers extends Record<StepKey, string> {}

interface EmailCapture {
  name: string;
  email: string;
  company: string;
  decisionRole: string;
}

const slideVariants = {
  enter: (d: number) => ({ x: d > 0 ? 24 : -24, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? -24 : 24, opacity: 0 }),
};

const transition = { duration: DUR.fast, ease: EASE } as const;

interface Props {
  buttonText?: string;
  variant?: "primary" | "banner" | "secondary";
  /** "dark" renders the secondary button for use on bg-deep sections. */
  tone?: "light" | "dark";
  className?: string;
}

export function QualificationIntake({
  buttonText = "Check project fit",
  variant = "primary",
  tone = "light",
  className,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [emailData, setEmailData] = useState<Partial<EmailCapture>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedTier, setSubmittedTier] = useState<"qualified" | "nurture" | null>(null);

  const submitLead = useMutation(api.leads.submit);

  const totalScreens = STEPS.length + 1; // questions + email capture (success is bonus)
  const progress =
    step <= STEPS.length
      ? Math.round(((step + 1) / (totalScreens + 1)) * 100)
      : 100;

  const currentStepDef = step < STEPS.length ? STEPS[step] : null;

  const canAdvance = useCallback(() => {
    if (step < STEPS.length) {
      const s = STEPS[step];
      const val = answers[s.key] ?? "";
      if (s.type === "tiles") return val.length > 0;
      return val.length >= s.minLength;
    }
    if (step === STEPS.length) {
      const { name = "", email = "" } = emailData;
      return name.trim().length > 0 && email.includes("@");
    }
    return false;
  }, [step, answers, emailData]);

  const advance = useCallback(() => {
    setDirection(1);
    setStep((s) => s + 1);
  }, []);

  const back = useCallback(() => {
    setDirection(-1);
    setStep((s) => s - 1);
  }, []);

  const setAnswer = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    if (!emailData.name || !emailData.email) return;
    setSubmitting(true);
    setError(null);
    try {
      await submitLead({
        name: emailData.name,
        email: emailData.email,
        company: emailData.company,
        message: answers.successCriteria ?? "",
        source: "qualification_intake",
        serviceInterest: answers.serviceInterest,
        budget: answers.budget,
        timeline: answers.timeline,
        projectMaturity: answers.projectMaturity,
        successCriteria: answers.successCriteria,
        biggestRisk: answers.biggestRisk,
        decisionRole: emailData.decisionRole,
      });
      setSubmittedTier(computeTier(answers.budget, answers.timeline, answers.projectMaturity));
      setDirection(1);
      trackOpenAILead();
      setStep(STEPS.length + 1);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const close = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStep(0);
      setAnswers({});
      setEmailData({});
      setError(null);
      setDirection(1);
      setSubmittedTier(null);
    }, 350);
  };

  return (
    <>
      {variant === "secondary" ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={cn(btn.secondary, className)}
        >
          {buttonText}
        </button>
      ) : variant === "primary" ? (
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className={cn(btn.primary, className)}
        >
          <span className="text-nowrap">{buttonText}</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className={cn(btn.primary, className)}
        >
          {buttonText}
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast, ease: EASE }}
          >
            {/* Backdrop */}
            <div
              className="modal-scrim absolute inset-0"
              onClick={close}
            />

            {/* Card */}
            <motion.div
              className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded border border-divider bg-paper"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: DUR.base, ease: EASE }}
              style={{ maxHeight: "90vh" }}
            >
              {/* Progress bar */}
              <div className="h-px flex-shrink-0 bg-divider">
                <motion.div
                  className="-mb-px h-[2px] bg-ink"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: DUR.base, ease: EASE }}
                />
              </div>

              {/* Close */}
              <button
                onClick={close}
                className="absolute right-4 top-4 z-10 rounded p-2.5 text-text-muted transition-colors duration-200 hover:text-ink"
                aria-label="Close"
              >
                <X className="h-5 w-5 text-text-muted" />
              </button>

              {/* Scrollable content */}
              <div className="overflow-y-auto flex-1" style={{ minHeight: 360 }}>
                <AnimatePresence custom={direction} mode="wait">
                  {/* Tile/textarea question steps */}
                  {step < STEPS.length && currentStepDef && (
                    <motion.div
                      key={`step-${step}`}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={transition}
                      className="px-8 pt-8 pb-4"
                    >
                      <p className="label label-sq mb-4 text-ink">
                        Question {step + 1} of {STEPS.length}
                      </p>
                      <h2 className="h5 mb-2 text-ink">
                        {currentStepDef.title}
                      </h2>
                      <p className="text-text-muted font-body text-sm mb-6">
                        {currentStepDef.subtitle}
                      </p>

                      {currentStepDef.type === "tiles" && (
                        <div className="grid grid-cols-2 gap-3">
                          {currentStepDef.options.map((opt) => {
                            const selected = answers[currentStepDef.key] === opt;
                            return (
                              <button
                                key={opt}
                                onClick={() => setAnswer(currentStepDef.key, opt)}
                                className={cn(
                                  "rounded border p-4 text-left font-body text-sm transition-colors duration-200",
                                  selected
                                    ? "border-ink bg-ink text-paper"
                                    : "border-divider bg-transparent text-ink hover:border-ink"
                                )}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {currentStepDef.type === "textarea" && (
                        <div>
                          <textarea
                            value={answers[currentStepDef.key] ?? ""}
                            onChange={(e) =>
                              setAnswer(currentStepDef.key, e.target.value)
                            }
                            placeholder={currentStepDef.placeholder}
                            rows={5}
                            className="w-full resize-none rounded border border-divider bg-transparent p-4 font-body text-sm text-ink transition-colors duration-200 placeholder:text-text-muted focus:border-ink focus:outline-none"
                          />
                          <p
                            className={cn(
                              "text-xs mt-1 transition-colors",
                              (answers[currentStepDef.key] ?? "").length >=
                                currentStepDef.minLength
                                ? "text-text-muted"
                                : "text-muted"
                            )}
                          >
                            {(answers[currentStepDef.key] ?? "").length} /{" "}
                            {currentStepDef.minLength} min characters
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Email capture */}
                  {step === STEPS.length && (
                    <motion.div
                      key="email"
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={transition}
                      className="px-8 pt-8 pb-4"
                    >
                      <p className="label label-sq mb-4 text-ink">
                        Almost there
                      </p>
                      <h2 className="h5 mb-2 text-ink">
                        Where should we send your results?
                      </h2>
                      <p className="text-text-muted font-body text-sm mb-6">
                        We&apos;ll review your answers and reach out within 1
                        business day.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(
                          [
                            {
                              key: "name",
                              label: "Name",
                              required: true,
                              type: "text",
                              placeholder: "Jane Smith",
                            },
                            {
                              key: "email",
                              label: "Work Email",
                              required: true,
                              type: "email",
                              placeholder: "jane@company.com",
                            },
                            {
                              key: "company",
                              label: "Company",
                              required: false,
                              type: "text",
                              placeholder: "Acme Corp",
                            },
                            {
                              key: "decisionRole",
                              label: "Your Role",
                              required: false,
                              type: "text",
                              placeholder: "CTO, Founder, PM...",
                            },
                          ] as const
                        ).map((field) => (
                          <div key={field.key}>
                            <label className="label mb-2 block text-text-muted">
                              {field.label}
                              {field.required && (
                                <span className="text-text ml-0.5">*</span>
                              )}
                            </label>
                            <input
                              type={field.type}
                              value={emailData[field.key] ?? ""}
                              onChange={(e) =>
                                setEmailData((p) => ({
                                  ...p,
                                  [field.key]: e.target.value,
                                }))
                              }
                              placeholder={field.placeholder}
                              className="w-full rounded border border-divider bg-transparent px-4 py-3 font-body text-sm text-ink transition-colors duration-200 placeholder:text-text-muted focus:border-ink focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>

                      {error && (
                        <p className="mt-4 text-sm text-red-500">{error}</p>
                      )}
                    </motion.div>
                  )}

                  {/* Success */}
                  {step === STEPS.length + 1 && (
                    <motion.div
                      key="success"
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={transition}
                      className="px-8 py-16 flex flex-col items-center text-center"
                    >
                      <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded bg-ink`}>
                        <Check className="h-5 w-5 text-paper" strokeWidth={2} />
                      </div>
                      {submittedTier === "qualified" ? (
                        <>
                          <h2 className="h5 mb-3 text-ink">
                            You look like a great fit.
                          </h2>
                          <p className="font-body text-text-muted max-w-sm mb-8">
                            Your answers are in. Pick a time for a free 30-minute
                            call now, or we&apos;ll email you within one business day.
                          </p>
                          <a
                            href={BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mb-4 inline-flex h-12 items-center justify-center rounded bg-ink px-7 label text-paper transition-colors duration-[400ms] hover:bg-primary-dark hover:text-white"
                          >
                            Book a call now
                          </a>
                        </>
                      ) : (
                        <>
                          <h2 className="h5 mb-3 text-ink">
                            You&apos;re in the queue.
                          </h2>
                          <p className="font-body text-text-muted max-w-sm mb-8">
                            We&apos;ll review your answers and send a tailored
                            discovery questionnaire within 2–3 business days to
                            help scope the right engagement.
                          </p>
                          <a
                            href={BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="label mb-4 border-b border-ink pb-1 text-ink"
                          >
                            Prefer to talk now? Book a call
                          </a>
                        </>
                      )}
                      <button
                        onClick={close}
                        className="label text-text-muted transition-colors duration-200 hover:text-ink"
                      >
                        Close
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer nav — hidden on success */}
              {step <= STEPS.length && (
                <div className="flex flex-shrink-0 items-center justify-between border-t border-divider px-8 py-5">
                  <button
                    onClick={step === 0 ? close : back}
                    className="label flex items-center gap-1.5 text-text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {step === 0 ? (
                      "Cancel"
                    ) : (
                      <>
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </>
                    )}
                  </button>

                  {step < STEPS.length ? (
                    <Button
                      onClick={advance}
                      disabled={!canAdvance()}
                      size="sm"
                      className="label h-11 rounded bg-ink px-6 text-paper transition-colors duration-[400ms] hover:bg-primary-dark hover:text-white disabled:cursor-not-allowed disabled:bg-divider disabled:text-text-muted"
                    >
                      Continue
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={!canAdvance() || submitting}
                      size="sm"
                      className="label h-11 rounded bg-ink px-6 text-paper transition-colors duration-[400ms] hover:bg-primary-dark hover:text-white disabled:cursor-not-allowed disabled:bg-divider disabled:text-text-muted"
                    >
                      {submitting ? "Submitting…" : "Submit"}
                    </Button>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
