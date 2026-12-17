"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { CONTACT_EMAIL } from "@/lib/seo";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
import { Arrow } from "@/components/ui/cta-button";
import { Field, inputClass } from "@/components/ui/field";

export const CARRIERS = [
  "AT&T",
  "Verizon",
  "T-Mobile",
  "Google Voice",
  "RingCentral",
  "Spectrum",
  "Xfinity / Comcast",
  "Other",
];

const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA",
  "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM",
  "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA",
  "WV", "WI", "WY",
];

export function defaultAutoText(business: string) {
  const name = business.trim() || "[your business]";
  return `Hi, this is ${name}. Sorry we missed your call! Reply here with your name, your vehicle and what you need, and we'll get right back to you. Reply STOP to opt out.`;
}

const digits = (s: string) => s.replace(/\D/g, "");

type FormState = {
  legalName: string;
  dbaName: string;
  einStatus: "ein" | "sole-prop";
  ein: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  website: string;
  contactName: string;
  email: string;
  alertCell: string;
  businessPhone: string;
  carrier: string;
  carrierOther: string;
  hours: string;
  autoText: string;
  notes: string;
  smsConsent: boolean;
};

const INITIAL: FormState = {
  legalName: "",
  dbaName: "",
  einStatus: "ein",
  ein: "",
  street: "",
  city: "",
  state: "NC",
  zip: "",
  website: "",
  contactName: "",
  email: "",
  alertCell: "",
  businessPhone: "",
  carrier: "",
  carrierOther: "",
  hours: "",
  autoText: defaultAutoText(""),
  notes: "",
  smsConsent: false,
};

type Errors = Partial<Record<keyof FormState, string>>;

export function validate(f: FormState): Errors {
  const e: Errors = {};
  const req = (k: keyof FormState, msg: string) => {
    if (typeof f[k] === "string" && !(f[k] as string).trim()) e[k] = msg;
  };
  req("legalName", "Enter the business's legal name.");
  req("street", "Enter the street address.");
  req("city", "Enter the city.");
  req("contactName", "Enter your name.");
  req("hours", "Enter your business hours.");
  req("autoText", "Enter the text customers should get.");
  if (f.einStatus === "ein" && digits(f.ein).length !== 9) e.ein = "An EIN has 9 digits (like 12-3456789).";
  if (!/^\d{5}$/.test(f.zip.trim())) e.zip = "Enter a 5-digit ZIP code.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email.";
  if (digits(f.alertCell).replace(/^1/, "").length !== 10) e.alertCell = "Enter a 10-digit cell number.";
  if (digits(f.businessPhone).replace(/^1/, "").length !== 10)
    e.businessPhone = "Enter the 10-digit number customers call.";
  if (!f.carrier) e.carrier = "Pick the phone company for that number.";
  if (f.carrier === "Other" && !f.carrierOther.trim()) e.carrierOther = "Enter the phone company.";
  if (f.autoText.length > 320) e.autoText = "Keep the text under 320 characters.";
  if (!f.smsConsent) e.smsConsent = "Check this box so we can text you missed-call alerts.";
  return e;
}

/** Packs every answer into the lead's message, one "• Label: value" line each. */
export function buildSummary(f: FormState): string {
  const carrier = f.carrier === "Other" ? `Other: ${f.carrierOther.trim()}` : f.carrier;
  const lines: [string, string][] = [
    ["Form", "Missed-call text-back client onboarding"],
    ["Legal business name", f.legalName.trim()],
    ["Name customers know", f.dbaName.trim() || "(same as legal name)"],
    ["EIN", f.einStatus === "ein" ? f.ein.trim() : "None, sole proprietor"],
    ["Business address", `${f.street.trim()}, ${f.city.trim()}, ${f.state} ${f.zip.trim()}`],
    ["Website", f.website.trim() || "(none)"],
    ["Contact name", f.contactName.trim()],
    ["Contact email", f.email.trim()],
    ["Cell for owner alerts", f.alertCell.trim()],
    ["Business phone customers call", f.businessPhone.trim()],
    ["Carrier for that number", carrier],
    ["Business hours", f.hours.trim()],
    ["Auto-text wording", f.autoText.trim()],
    ["SMS alert consent", f.smsConsent ? `Yes (${new Date().toISOString()})` : "No"],
    ["Notes", f.notes.trim() || "(none)"],
  ];
  return lines.map(([k, v]) => `• ${k}: ${v}`).join("\n");
}

export function OnboardingForm() {
  const submitLead = useMutation(api.leads.submit);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [autoTextEdited, setAutoTextEdited] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      // Keep the suggested auto-text in step with the business name until it's edited.
      if (!autoTextEdited && (key === "legalName" || key === "dbaName")) {
        next.autoText = defaultAutoText(next.dbaName || next.legalName);
      }
      return next;
    });
    // Switching to sole proprietor hides the EIN box, so drop its error too.
    const cleared: (keyof FormState)[] = key === "einStatus" ? [key, "ein"] : [key];
    if (cleared.some((k) => errors[k])) {
      setErrors((prev) => ({ ...prev, ...Object.fromEntries(cleared.map((k) => [k, undefined])) }));
    }
  };

  const text = (key: keyof FormState) => ({
    id: key,
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      set(key, e.target.value as never),
    className: inputClass(Boolean(errors[key])),
    "aria-invalid": Boolean(errors[key]) || undefined,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(first)?.focus();
      return;
    }
    setLoading(true);
    setSendError(null);
    try {
      await submitLead({
        name: form.contactName.trim(),
        email: form.email.trim(),
        company: (form.dbaName || form.legalName).trim(),
        serviceInterest: "Missed-call text-back (onboarding)",
        message: buildSummary(form),
        source: "client-onboarding",
      });
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Error submitting onboarding form:", err);
      setSendError(
        `Your form didn't send. Check your connection and try again, or email ${CONTACT_EMAIL}.`,
      );
    } finally {
      setLoading(false);
    }
  };

  const sectionTitle = (step: string, title: string) => (
    <div className="border-t border-divider pt-8 first:border-t-0 first:pt-0">
      <p className="label label-sq text-ink">{step}</p>
      <h2 className="h5 mt-3 text-ink">{title}</h2>
    </div>
  );

  return (
    <div className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40">
      <div className="grid gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionHeading
            as="h1"
            size="lg"
            eyebrow="Client setup"
            title="Let's set up your"
            flourish="text-back line."
            description="Fill this out once. Phone companies need exact business details before your line can send texts, so please match what's on your business records."
          />

          <div data-reveal className="mt-10 border-b border-divider">
            {[
              {
                title: "1. We register your line",
                desc: "We file your texting registration with the carriers. Approval usually takes 1 to 2 weeks.",
              },
              {
                title: "2. You turn on call forwarding",
                desc: "Calls you don't answer forward to your Sira number. We'll send the exact steps for your carrier.",
              },
              {
                title: "3. We test it together",
                desc: "One test missed call, and your free month starts the day it goes live.",
              },
            ].map(({ title, desc }) => (
              <div key={title} className="border-t border-divider py-5">
                <p className="h6 text-ink">{title}</p>
                <p className="p-s mt-2 text-muted">{desc}</p>
              </div>
            ))}
          </div>
          <p data-reveal className="p-s mt-6 text-text-muted">
            What you send here goes only to SIRA and is used to set up your service and register
            your line with the phone carriers. See our{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">Privacy Policy</Link>.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7 lg:col-start-6">
          <div data-reveal>
            {submitted ? (
              <div className="border-t border-divider pt-8">
                <p className="label label-sq text-ink">Sent</p>
                <h2 className="h4 mt-4 text-ink">Got it, thank you.</h2>
                <p className="mt-4 max-w-md text-muted">
                  Julio will review your details and reach out to start your registration and
                  forwarding setup. If anything changes, just reply to the confirmation email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {sectionTitle("Step 1", "Your business")}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Legal business name" htmlFor="legalName" required hint="as registered" error={errors.legalName}>
                    <input type="text" autoComplete="organization" placeholder="Example Auto Repair LLC" {...text("legalName")} />
                  </Field>
                  <Field label="Name customers know you by" htmlFor="dbaName" hint="if different" error={errors.dbaName}>
                    <input type="text" placeholder="Example Mobile Mechanic" {...text("dbaName")} />
                  </Field>
                </div>

                <fieldset>
                  <legend className="label mb-2 block text-text-muted">
                    Tax ID<span className="text-primary"> *</span>
                  </legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { value: "ein", label: "My business has an EIN" },
                      { value: "sole-prop", label: "No EIN, I'm a sole proprietor" },
                    ].map((o) => (
                      <label
                        key={o.value}
                        className={`flex cursor-pointer items-center gap-3 rounded border px-4 py-3 transition-colors duration-[400ms] ease-site ${
                          form.einStatus === o.value ? "border-ink text-ink" : "border-divider text-muted"
                        }`}
                      >
                        <input
                          type="radio"
                          name="einStatus"
                          value={o.value}
                          checked={form.einStatus === o.value}
                          onChange={() => set("einStatus", o.value as FormState["einStatus"])}
                          className="accent-ink"
                        />
                        {o.label}
                      </label>
                    ))}
                  </div>
                  {form.einStatus === "ein" ? (
                    <div className="mt-3">
                      <Field label="EIN" htmlFor="ein" required error={errors.ein}>
                        <input type="text" inputMode="numeric" placeholder="12-3456789" maxLength={10} {...text("ein")} />
                      </Field>
                    </div>
                  ) : (
                    <p className="p-s mt-3 text-muted">
                      That&apos;s fine. Sole proprietors register with the owner&apos;s details instead, and the
                      carrier may text a one-time code to your cell to confirm.
                    </p>
                  )}
                </fieldset>

                <Field label="Business address" htmlFor="street" required hint="street" error={errors.street}>
                  <input type="text" autoComplete="street-address" placeholder="123 Main St" {...text("street")} />
                </Field>
                <div className="grid gap-5 sm:grid-cols-[2fr_1fr_1fr]">
                  <Field label="City" htmlFor="city" required error={errors.city}>
                    <input type="text" autoComplete="address-level2" placeholder="Charlotte" {...text("city")} />
                  </Field>
                  <Field label="State" htmlFor="state" required error={errors.state}>
                    <select autoComplete="address-level1" {...text("state")}>
                      {US_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="ZIP" htmlFor="zip" required error={errors.zip}>
                    <input type="text" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="28205" {...text("zip")} />
                  </Field>
                </div>
                <Field label="Website" htmlFor="website" hint="optional" error={errors.website}>
                  <input type="url" autoComplete="url" placeholder="https://yourshop.com" {...text("website")} />
                </Field>

                {sectionTitle("Step 2", "Who we work with")}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name" htmlFor="contactName" required error={errors.contactName}>
                    <input type="text" autoComplete="name" placeholder="First and last name" {...text("contactName")} />
                  </Field>
                  <Field label="Email" htmlFor="email" required error={errors.email}>
                    <input type="email" autoComplete="email" placeholder="you@example.com" {...text("email")} />
                  </Field>
                </div>
                <Field label="Your cell for missed-call alerts" htmlFor="alertCell" required error={errors.alertCell}>
                  <input type="tel" autoComplete="tel" placeholder="(704) 555-0123" {...text("alertCell")} />
                </Field>

                {sectionTitle("Step 3", "Your business phone")}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Number customers call" htmlFor="businessPhone" required error={errors.businessPhone}>
                    <input type="tel" placeholder="(704) 555-0199" {...text("businessPhone")} />
                  </Field>
                  <Field label="Phone company for that number" htmlFor="carrier" required error={errors.carrier}>
                    <select {...text("carrier")}>
                      <option value="">Select…</option>
                      {CARRIERS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                {form.carrier === "Other" && (
                  <Field label="Which phone company?" htmlFor="carrierOther" required error={errors.carrierOther}>
                    <input type="text" placeholder="e.g. Mint Mobile, Ooma" {...text("carrierOther")} />
                  </Field>
                )}

                {sectionTitle("Step 4", "Your text-back")}
                <Field label="Business hours" htmlFor="hours" required error={errors.hours}>
                  <input type="text" placeholder="Mon–Fri 8am–6pm, Sat 9am–2pm, closed Sun" {...text("hours")} />
                </Field>
                <Field label="Text customers get after a missed call" htmlFor="autoText" required error={errors.autoText}>
                  <textarea
                    rows={4}
                    {...text("autoText")}
                    onChange={(e) => {
                      setAutoTextEdited(true);
                      set("autoText", e.target.value);
                    }}
                    className={`${inputClass(Boolean(errors.autoText))} resize-none`}
                  />
                  <p className="label mt-2 text-text-muted">
                    We suggested a message. Change it however you like. {form.autoText.length} characters.
                  </p>
                </Field>
                <Field label="Anything else we should know?" htmlFor="notes" hint="optional" error={errors.notes}>
                  <textarea
                    rows={3}
                    placeholder="Service area, after-hours preferences, questions…"
                    {...text("notes")}
                    className={`${inputClass(false)} resize-none`}
                  />
                </Field>

                <div>
                  <label
                    htmlFor="smsConsent"
                    className={`p-s flex cursor-pointer items-start gap-3 rounded border p-4 text-muted ${
                      errors.smsConsent ? "border-red-500" : "border-divider"
                    }`}
                  >
                    <input
                      id="smsConsent"
                      type="checkbox"
                      checked={form.smsConsent}
                      onChange={(e) => set("smsConsent", e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                    />
                    <span>
                      I agree to receive text messages from SIRA (Aira Development LLC) at the cell
                      number above, with alerts about missed calls to my business and service
                      updates. Message frequency varies. Message and data rates may apply. Reply
                      HELP for help or STOP to opt out at any time. See our{" "}
                      <Link href="/terms" className="underline underline-offset-4 hover:text-ink">Terms</Link> and{" "}
                      <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">Privacy Policy</Link>.
                    </span>
                  </label>
                  {errors.smsConsent && <p className="label mt-1.5 text-right text-red-600">{errors.smsConsent}</p>}
                </div>

                {Object.keys(errors).some((k) => errors[k as keyof FormState]) && (
                  <p role="alert" className="label text-red-600">
                    A few answers need a fix. They&apos;re marked in red above.
                  </p>
                )}
                {sendError && (
                  <p role="alert" className="label text-red-600">
                    {sendError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`cta ${btn.primary} w-full`}
                >
                  {loading ? "Sending…" : "Send my details"}
                  <Arrow />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
