"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { sendGAEvent } from "@next/third-parties/google";
import { btn } from "@/components/ui/section-heading";
import { Arrow } from "@/components/ui/cta-button";
import { inputClass } from "@/components/ui/field";

/**
 * Opt-in signup for The Sira Signal, the weekly newsletter. Posts to
 * /api/newsletter/subscribe, which adds the person to the Mailchimp audience
 * with the "newsletter" tag. Nobody is subscribed without submitting this form.
 */
export function NewsletterSignup({ className = "" }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  // Honeypot: real people never see or fill this field.
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, firstName, company }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(
          data.error === "invalid_email"
            ? "Please enter a valid email address."
            : "Something went wrong. Please try again.",
        );
      }
      sendGAEvent("event", "newsletter_signup", { location: window.location.pathname });
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section
      aria-labelledby="newsletter-signup-heading"
      className={`grid gap-x-[var(--grid-gutter)] gap-y-8 border-t border-divider pt-10 lg:grid-cols-12 ${className}`}
    >
      <div className="lg:col-span-4">
        <p className="label label-sq text-ink">The Sira Signal</p>
        <h2 id="newsletter-signup-heading" className="h4 mt-6 text-ink">
          AI news for small businesses, every Tuesday
        </h2>
        <p className="p-s mt-4 max-w-sm text-muted">
          The week&apos;s AI news in plain English: what changed, why it matters to a small team,
          and one thing to try. A 3-minute read.
        </p>
      </div>

      <div className="lg:col-span-7 lg:col-start-6">
        {status === "done" ? (
          <p role="status" className="p-l text-ink">
            You&apos;re in. The next issue arrives Tuesday morning.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end">
            <div>
              <label htmlFor="newsletter-first-name" className="label mb-2 block text-text-muted">
                First name
              </label>
              <input
                id="newsletter-first-name"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={inputClass(false)}
                placeholder="Alex"
              />
            </div>
            <div>
              <label htmlFor="newsletter-email" className="label mb-2 block text-text-muted">
                Email<span className="text-primary"> *</span>
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass(status === "error")}
                placeholder="you@company.com"
              />
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="newsletter-company">Company</label>
              <input
                id="newsletter-company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className={`cta ${btn.primary} w-full sm:w-auto`}
            >
              {status === "sending" ? "Subscribing…" : "Subscribe"}
              <Arrow />
            </button>
            {error && (
              <p role="alert" className="label text-red-600 sm:col-span-3">
                {error}
              </p>
            )}
            <p className="p-s text-text-muted sm:col-span-3">
              One email a week. Unsubscribe anytime. See our{" "}
              <Link href="/privacy" className="underline underline-offset-4 hover:text-primary">
                privacy policy
              </Link>
              .
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
