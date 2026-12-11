"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { BOOKING_URL } from "@/lib/seo";
import { Field, inputClass } from "@/components/ui/field";
import { btn } from "@/components/ui/section-heading";
import { ACCOUNT_RANGES, INITIAL, PLATFORMS, buildMessage, track, validate, type Errors, type FormState } from "./form-logic";
import { trackOpenAILead } from "@/lib/openai-pixel";

export function SocialLeadForm() {
  const submitLead = useMutation(api.leads.submit);
  const [f, setF] = useState<FormState>(INITIAL);
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF((prev) => ({ ...prev, [k]: e.target.value }));
  const toggle = (p: string) =>
    setPlatforms((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    setFailed(false);
    try {
      await submitLead({
        name: f.name.trim(),
        email: f.email.trim(),
        company: f.business.trim(),
        message: buildMessage(f, platforms),
        source: "multi-account-social",
        serviceInterest: "Multi-account social",
      });
      track("generate_lead", { form: "multi_account_social" });
      trackOpenAILead();
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting multi-account social form:", err);
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-4xl border border-divider bg-surface p-8 shadow-card">
        <CheckCircle2 className="h-8 w-8 text-primary" strokeWidth={2.2} aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">Got it. We&apos;ll send your account plan.</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Want to talk it through now? Pick a time for a 30-minute planning call.
        </p>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-6`}>
          Book the planning call
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-4xl border border-divider bg-surface p-8 shadow-card">
      <p className="font-display text-lg font-semibold text-ink">Get your account plan</p>
      <p className="mt-1 text-sm text-muted">We map which accounts to run, on which platforms, and the monthly price.</p>
      <div className="mt-6 grid gap-4">
        <Field label="Your name" htmlFor="ms-name" required error={errors.name}>
          <input id="ms-name" autoComplete="name" value={f.name} onChange={set("name")} className={inputClass(!!errors.name)} />
        </Field>
        <Field label="Business or brand" htmlFor="ms-business" required error={errors.business}>
          <input id="ms-business" autoComplete="organization" value={f.business} onChange={set("business")} className={inputClass(!!errors.business)} />
        </Field>
        <Field label="How many accounts?" htmlFor="ms-accounts" required error={errors.accounts}>
          <select id="ms-accounts" value={f.accounts} onChange={set("accounts")} className={inputClass(!!errors.accounts)}>
            <option value="">Choose one</option>
            {ACCOUNT_RANGES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Platforms</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {PLATFORMS.map((p) => (
              <label
                key={p}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm ${
                  platforms.includes(p) ? "border-primary bg-primary/10 text-primary-dark" : "border-divider text-muted"
                }`}
              >
                <input type="checkbox" className="sr-only" checked={platforms.includes(p)} onChange={() => toggle(p)} />
                {p}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label="Email" htmlFor="ms-email" required error={errors.email}>
          <input id="ms-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} className={inputClass(!!errors.email)} />
        </Field>
        <Field label="Best phone for a callback" htmlFor="ms-phone" required error={errors.phone}>
          <input id="ms-phone" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={inputClass(!!errors.phone)} />
        </Field>
      </div>
      {failed && (
        <p className="mt-4 text-sm text-red-500">Something went wrong. Please try again, or book a call below.</p>
      )}
      <button type="submit" disabled={sending} className={`${btn.primary} mt-6 w-full disabled:opacity-60`}>
        {sending ? "Sending…" : "Get my account plan"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">No card needed. We only use this to send your plan.</p>
    </form>
  );
}
