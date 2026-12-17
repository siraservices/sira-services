"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { BOOKING_URL } from "@/lib/seo";
import { Field, inputClass } from "@/components/ui/field";
import { btn } from "@/components/ui/section-heading";
import { Arrow, CtaButton } from "@/components/ui/cta-button";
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
      <div className="border-t border-divider pt-8">
        <h3 className="h4 text-ink">Got it. We&apos;ll send your account plan.</h3>
        <p className="mt-4 max-w-sm text-muted">
          Want to talk it through now? Pick a time for a 30-minute planning call.
        </p>
        <CtaButton href={BOOKING_URL} external label="Book the planning call" className="mt-6" />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border-t border-divider pt-6">
      <p className="h5 text-ink">Get your account plan</p>
      <p className="p-s mt-2 text-muted">We map which accounts to run, on which platforms, and the monthly price.</p>
      <div className="mt-6 grid gap-5">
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
          <legend className="label mb-2 block text-text-muted">Platforms</legend>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((p) => (
              <label
                key={p}
                className={`label cursor-pointer rounded border px-3 py-2 transition-colors duration-[400ms] ease-site focus-within:outline focus-within:outline-1 focus-within:outline-offset-2 focus-within:outline-[color:var(--clr-header)] ${
                  platforms.includes(p)
                    ? "border-[color:var(--clr-header)] bg-[color:var(--clr-header)] text-[color:var(--clr-bg)]"
                    : "border-divider text-text-muted hover:border-[color:var(--clr-header)] hover:text-ink"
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
        <p className="label mt-4 text-red-600">Something went wrong. Please try again, or book a call below.</p>
      )}
      <button type="submit" disabled={sending} className={`cta ${btn.primary} mt-6 w-full`}>
        {sending ? "Sending…" : "Get my account plan"}
        <Arrow />
      </button>
      <p className="p-s mt-3 text-text-muted">No card needed. We only use this to send your plan.</p>
    </form>
  );
}
