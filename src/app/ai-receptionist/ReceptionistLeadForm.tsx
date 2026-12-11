"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { BOOKING_URL } from "@/lib/seo";
import { Field, inputClass } from "@/components/ui/field";
import { btn } from "@/components/ui/section-heading";
import { BUSINESS_TYPES, INITIAL, buildMessage, track, validate, type Errors, type FormState } from "./form-logic";
import { trackOpenAILead } from "@/lib/openai-pixel";

export function ReceptionistLeadForm() {
  const submitLead = useMutation(api.leads.submit);
  const [f, setF] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF((prev) => ({ ...prev, [k]: e.target.value }));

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
        message: buildMessage(f),
        source: "ai-receptionist",
        serviceInterest: "AI receptionist",
      });
      track("generate_lead", { form: "ai_receptionist" });
      trackOpenAILead();
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting AI receptionist form:", err);
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-4xl border border-divider bg-surface p-8 shadow-card">
        <CheckCircle2 className="h-8 w-8 text-primary" strokeWidth={2.2} aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-semibold text-ink">Got it. We&apos;ll reach out to set it up.</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Want to skip the wait? Pick a time for your 30-minute setup call now.
        </p>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`${btn.primary} mt-6`}>
          Book the setup call
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-4xl border border-divider bg-surface p-8 shadow-card">
      <p className="font-display text-lg font-semibold text-ink">Start your free month</p>
      <p className="mt-1 text-sm text-muted">Five fields. We call you to set it up.</p>
      <div className="mt-6 grid gap-4">
        <Field label="Your name" htmlFor="rl-name" required error={errors.name}>
          <input id="rl-name" autoComplete="name" value={f.name} onChange={set("name")} className={inputClass(!!errors.name)} />
        </Field>
        <Field label="Business name" htmlFor="rl-business" required error={errors.business}>
          <input id="rl-business" autoComplete="organization" value={f.business} onChange={set("business")} className={inputClass(!!errors.business)} />
        </Field>
        <Field label="Type of business" htmlFor="rl-type" required error={errors.businessType}>
          <select id="rl-type" value={f.businessType} onChange={set("businessType")} className={inputClass(!!errors.businessType)}>
            <option value="">Choose one</option>
            {BUSINESS_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field label="Email" htmlFor="rl-email" required error={errors.email}>
          <input id="rl-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} className={inputClass(!!errors.email)} />
        </Field>
        <Field label="Best phone for a callback" htmlFor="rl-phone" required error={errors.phone}>
          <input id="rl-phone" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={inputClass(!!errors.phone)} />
        </Field>
      </div>
      {failed && (
        <p className="mt-4 text-sm text-red-500">Something went wrong. Please try again, or book a call below.</p>
      )}
      <button type="submit" disabled={sending} className={`${btn.primary} mt-6 w-full disabled:opacity-60`}>
        {sending ? "Sending…" : "Start my free month"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">No card needed. We only use this to call you about setup.</p>
    </form>
  );
}
