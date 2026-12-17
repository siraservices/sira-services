"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/seo";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading, btn } from "@/components/ui/section-heading";
import { Arrow } from "@/components/ui/cta-button";
import { Field, inputClass } from "@/components/ui/field";
import { trackOpenAILead } from "@/lib/openai-pixel";

export const SERVICE_OPTIONS = [
  "Machine Learning Development",
  "Computer Vision Solutions",
  "AI Process Automation",
  "AI Integration & Agent Orchestration",
  "Websites & Maintenance",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
] as const;

const leadFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  serviceInterest: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(1, "Please describe your project"),
});

type LeadFormValues = z.infer<typeof leadFormSchema>;

export function ConversionSection() {
  const submitLead = useMutation(api.leads.submit);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
  });

  const onSubmit = async (data: LeadFormValues) => {
    setLoading(true);
    setError(null);
    try {
      await submitLead({
        name: data.name,
        email: data.email,
        serviceInterest: data.serviceInterest || undefined,
        budget: data.budget || undefined,
        message: data.message,
        source: "homepage",
      });
      reset();
      trackOpenAILead();
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const metaRow = "flex items-baseline justify-between gap-6 border-t border-divider py-4";

  return (
    <section id="booking" className="section-pad border-t border-divider">
      <div className="grid gap-x-[var(--grid-gutter)] gap-y-12 lg:grid-cols-12">
        {/* Left: heading + contact details */}
        <Reveal className="lg:col-span-5">
          <SectionHeading
            eyebrow="Start here"
            title="Talk to an engineer,"
            flourish="not a sales team."
            description="Book a free 30-minute call, or send a note and get a reply within 24–48 hours."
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
              <span className="text-right">Within 24–48 hours</span>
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

        {/* Right: form */}
        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div data-reveal>
            {submitted ? (
              <div className="border-t border-divider pt-8">
                <p className="label label-sq text-ink">Sent</p>
                <h3 className="h4 mt-4 text-ink">Message received.</h3>
                <p className="mt-4 max-w-sm text-muted">
                  Thanks. You&apos;ll hear back within 24–48 hours. If it&apos;s urgent, book a
                  call and we&apos;ll talk sooner.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div>
                  <p className="label label-sq text-ink">Send a message</p>
                  <h3 className="h5 mt-3 text-ink">Tell us about the project.</h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" htmlFor="name" required error={errors.name?.message}>
                    <input id="name" type="text" placeholder="Your full name" aria-invalid={!!errors.name} className={inputClass(!!errors.name)} {...register("name")} />
                  </Field>
                  <Field label="Email" htmlFor="email" required error={errors.email?.message}>
                    <input id="email" type="email" placeholder="you@company.com" aria-invalid={!!errors.email} className={inputClass(!!errors.email)} {...register("email")} />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Service" htmlFor="serviceInterest" hint="optional">
                    <select id="serviceInterest" className={inputClass(false)} {...register("serviceInterest")}>
                      <option value="">Select a service…</option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Approximate budget" htmlFor="budget" hint="optional">
                    <select id="budget" className={inputClass(false)} {...register("budget")}>
                      <option value="">Select range…</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Tell us about your project" htmlFor="message" required error={errors.message?.message}>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="What problem are you trying to solve? What does success look like?"
                    aria-invalid={!!errors.message}
                    className={`${inputClass(!!errors.message)} resize-none`}
                    {...register("message")}
                  />
                </Field>

                {error && <p className="label text-red-600">{error}</p>}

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
    </section>
  );
}
