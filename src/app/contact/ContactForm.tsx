"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { sendGAEvent } from "@next/third-parties/google";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/seo";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
import { Arrow } from "@/components/ui/cta-button";
import { Field, inputClass } from "@/components/ui/field";
import { SERVICE_OPTIONS, BUDGET_OPTIONS } from "@/components/home/ConversionSection";
import { trackOpenAILead } from "@/lib/openai-pixel";

export function ContactForm() {
  const submitLead = useMutation(api.leads.submit);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    serviceInterest: "",
    budget: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof fieldErrors = {};
    if (!formData.name.trim()) next.name = "Enter your name.";
    if (!formData.email.trim()) next.email = "Enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      next.email = "Enter a valid email address.";
    if (!formData.message.trim()) next.message = "Tell me a little about the project.";
    setFieldErrors(next);
    const first = (["name", "email", "message"] as const).find((k) => next[k]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await submitLead({
        name: formData.name,
        email: formData.email,
        serviceInterest: formData.serviceInterest || undefined,
        budget: formData.budget || undefined,
        message: formData.message,
        source: "contact-page",
      });
      sendGAEvent("event", "contact_form_submit", {
        event_category: "engagement",
        event_label: "contact_page",
      });
      trackOpenAILead();
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
      setError(
        `Your message didn't send. Check your connection and try again, or email ${CONTACT_EMAIL}.`,
      );
    } finally {
      setLoading(false);
    }
  };

  const metaRow = "flex items-baseline justify-between gap-6 border-t border-divider py-4";

  return (
    <div className="px-[var(--grid-margin)] pb-[var(--section-y)] pt-32 sm:pt-40">
      <div className="grid gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading
            as="h1"
            size="lg"
            eyebrow="Contact"
            title="Start a project"
            flourish="with the engineer who builds it"
            description="Have a project in mind? Book a free 30-minute call, or fill out the form and get a reply within 24–48 hours."
          />

          <div data-reveal className="mt-10 border-b border-divider">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`cta ${metaRow} transition-colors duration-[400ms] ease-site hover:text-primary`}
            >
              <span>
                <span className="h6 block">Book a free 30-minute call</span>
                <span className="p-s mt-1 block text-muted">Google Meet · leave with a clear next step</span>
              </span>
              <Arrow />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={`${metaRow} transition-colors duration-[400ms] ease-site hover:text-primary`}
            >
              <span className="label text-text-muted">Email</span>
              <span className="text-right">{CONTACT_EMAIL}</span>
            </a>
            <div className={metaRow}>
              <span className="label text-text-muted">Reply time</span>
              <span className="text-right">Reply within 24–48 hours</span>
            </div>
            <div className={metaRow}>
              <span className="label text-text-muted">Location</span>
              <span className="text-right">Charlotte, NC · remote worldwide</span>
            </div>
            <div className={metaRow}>
              <span className="label text-text-muted">Hours</span>
              <span className="text-right">Eastern time · English / Español</span>
            </div>
          </div>
          <p data-reveal className="p-s mt-6 text-text-muted">
            What you send here goes only to SIRA and is used to reply to you. No
            newsletters, no sharing.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div data-reveal>
            {submitted ? (
              <div className="border-t border-divider pt-8">
                <p className="label label-sq text-ink">Sent</p>
                <h2 className="h4 mt-4 text-ink">Thank you</h2>
                <p className="mt-4 max-w-sm text-muted">
                  Your message has been received. I&apos;ll get back to you within
                  24–48 hours to discuss how we can work together.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <p className="label label-sq text-ink">Send a message</p>
                  <h2 className="h5 mt-3 text-ink">
                    Tell me about the project
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" htmlFor="name" required error={fieldErrors.name}>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      aria-invalid={!!fieldErrors.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClass(!!fieldErrors.name)}
                      placeholder="Your full name"
                    />
                  </Field>
                  <Field label="Email" htmlFor="email" required error={fieldErrors.email}>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      aria-invalid={!!fieldErrors.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputClass(!!fieldErrors.email)}
                      placeholder="you@example.com"
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Service" htmlFor="serviceInterest" hint="optional">
                    <select
                      id="serviceInterest"
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className={inputClass(false)}
                    >
                      <option value="">Select a service…</option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Approximate budget" htmlFor="budget" hint="optional">
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className={inputClass(false)}
                    >
                      <option value="">Select range…</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Tell me about your project" htmlFor="message" required error={fieldErrors.message}>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    aria-invalid={!!fieldErrors.message}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="What problem are you trying to solve? What does success look like?"
                    className={`${inputClass(!!fieldErrors.message)} resize-none`}
                  />
                </Field>

                {error && (
                  <p role="alert" className="label text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`cta ${btn.primary} w-full`}
                >
                  {loading ? "Sending…" : "Send message"}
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
