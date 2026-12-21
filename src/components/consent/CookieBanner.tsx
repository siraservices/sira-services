"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { btn } from "@/components/ui/section-heading";
import { OPEN_EVENT, saveChoice, type Category, type Choice } from "@/lib/consent";
import { useConsent } from "./useConsent";

const OPTIONS: { id: Category; name: string; detail: string }[] = [
  {
    id: "analytics",
    name: "Analytics",
    detail: "Google Analytics. Shows us which pages get visited.",
  },
  {
    id: "ads",
    name: "Advertising",
    detail: "The ChatGPT Ads pixel from OpenAI. Tells us when one of our ads led to an enquiry.",
  },
];

/* Reject and Accept share one style on purpose: neither choice is nudged. */
const choiceButton = cn(btn.secondary, "flex-1 justify-center px-4 py-3");
const textButton =
  "label border-b border-current pb-0.5 text-ink transition-colors duration-200 ease-site hover:text-text-muted";

/**
 * The cookie banner. Shown until the visitor answers, and again from the
 * footer's "Cookie settings". It sits above the chat widget's stacking level
 * and, on phones, above the row the chat button occupies.
 */
export function CookieBanner({
  reload = () => window.location.reload(),
}: {
  /** Called after a category that was on is turned off, to stop its running script. */
  reload?: () => void;
}) {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [draft, setDraft] = useState<Choice>({ analytics: false, ads: false });
  const region = useRef<HTMLElement>(null);
  const panelId = useId();

  useEffect(() => {
    const open = () => {
      setDraft({ analytics: consent.analytics, ads: consent.ads });
      setChoosing(true);
      setReopened(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, [consent.analytics, consent.ads]);

  useEffect(() => {
    if (reopened) region.current?.focus();
  }, [reopened]);

  if (!consent.ready || !(consent.needsAnswer || reopened)) return null;

  const finish = (next: Choice) => {
    const { turnedOff } = saveChoice(next);
    setReopened(false);
    setChoosing(false);
    setDraft({ analytics: false, ads: false });
    if (turnedOff.length > 0) reload();
  };

  return (
    <section
      ref={region}
      tabIndex={-1}
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-28 z-[2147483600] max-h-[calc(100dvh-8.5rem)] overflow-y-auto rounded border border-ink bg-paper p-5 text-ink outline-none sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[27rem]"
    >
      <p className="p-s">
        We use optional cookies to measure site use with Google Analytics and to measure our ads on
        ChatGPT. The site works the same without them.{" "}
        <Link href="/privacy#cookies" className="underline underline-offset-2 hover:text-text-muted">
          Privacy Policy
        </Link>
      </p>

      <button
        type="button"
        aria-expanded={choosing}
        aria-controls={panelId}
        onClick={() => setChoosing((open) => !open)}
        className={cn(textButton, "mt-4")}
      >
        Choose cookies
      </button>

      {choosing && (
        <div id={panelId} className="mt-4 space-y-3 border-t border-divider pt-4">
          {OPTIONS.map((option) => (
            <label key={option.id} className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={draft[option.id]}
                onChange={(event) => setDraft({ ...draft, [option.id]: event.target.checked })}
                className="mt-0.5 h-4 w-4 flex-none accent-ink"
              />
              <span className="p-s">
                <span className="font-semibold">{option.name}</span>
                <span className="block text-text-muted">{option.detail}</span>
              </span>
            </label>
          ))}
          <button type="button" onClick={() => finish(draft)} className={cn(choiceButton, "w-full")}>
            Save choices
          </button>
        </div>
      )}

      <div className="mt-5 flex gap-3">
        <button type="button" onClick={() => finish({ analytics: false, ads: false })} className={choiceButton}>
          Reject all
        </button>
        <button type="button" onClick={() => finish({ analytics: true, ads: true })} className={choiceButton}>
          Accept all
        </button>
      </div>
    </section>
  );
}
