"use client";

import { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { sendGAEvent } from "@next/third-parties/google";
import { api } from "../../../convex/_generated/api";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/seo";
import { Field, inputClass } from "@/components/ui/field";
import { btn } from "@/components/ui/section-heading";
import { Arrow } from "@/components/ui/cta-button";

const ROLES = ["Owner / founder", "Marketing / social", "Video editor / producer", "Other"];
const TEAM_SIZES = ["Just me", "2–10", "11–50", "51+"];
const VOLUMES = ["None yet", "1–2", "3–5", "6+"];
const WANTS = [
  { value: "diy", label: "Just the toolkit", sub: "I'll set it up myself" },
  { value: "install", label: "Install it for my team", sub: "Set up, branded and trained" },
  { value: "done-for-you", label: "Make the clips for me", sub: "Done-for-you, every month" },
];

export function ToolkitForm() {
  const request = useMutation(api.clipsToolkit.request);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    decisionRole: "",
    teamSize: "",
    videoVolume: "",
    wantsInstall: "diy",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [invalidLink, setInvalidLink] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("link") === "invalid") setInvalidLink(true);
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await request({
        name: form.name,
        email: form.email,
        company: form.company || undefined,
        decisionRole: form.decisionRole || undefined,
        teamSize: form.teamSize || undefined,
        videoVolume: form.videoVolume || undefined,
        wantsInstall: form.wantsInstall,
      });
      sendGAEvent("event", "generate_lead", {
        event_category: "lead_magnet",
        event_label: "clips_toolkit",
        wants: form.wantsInstall,
      });
      setSentTo(form.email);
    } catch (err) {
      console.error("Toolkit request failed:", err);
      setError(`That didn't go through. Check your email address and try again, or write to ${CONTACT_EMAIL}.`);
    } finally {
      setLoading(false);
    }
  };

  if (sentTo) {
    const wantsHelp = form.wantsInstall !== "diy";
    return (
      <div className="border-t border-divider pt-8">
        <h3 className="h4 text-ink">Check your inbox.</h3>
        <p className="mt-4 max-w-md text-muted">
          Your download link is on its way to <strong className="font-medium text-ink">{sentTo}</strong>. If you don&apos;t see it in a
          couple of minutes, check spam or promotions.
        </p>
        <div className="mt-8 max-w-md border-t border-dashed border-divider pt-6">
          <p className="h6 text-ink">
            {wantsHelp ? "You asked us to help. Let's find a time." : "Want it running this week without the setup?"}
          </p>
          <p className="p-s mt-2 text-muted">
            30 minutes: we look at your videos and recommend the fastest path to clips.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sendGAEvent("event", "book_call_click", { event_label: "clips_thankyou" })}
            className={`cta ${wantsHelp ? btn.primary : btn.secondary} mt-5`}
          >
            Book a free call
            <Arrow />
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 border-t border-divider pt-6">
      {invalidLink && (
        <p role="status" className="p-s rounded border border-divider px-4 py-3 text-ink">
          That download link didn&apos;t work. Enter your email again and we&apos;ll send you a fresh one.
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="tk-name" required>
          <input id="tk-name" required autoComplete="name" value={form.name} onChange={set("name")} className={inputClass(false)} placeholder="Your name" />
        </Field>
        <Field label="Work email" htmlFor="tk-email" required>
          <input id="tk-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={inputClass(false)} placeholder="you@business.com" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Business" htmlFor="tk-company" hint="optional">
          <input id="tk-company" autoComplete="organization" value={form.company} onChange={set("company")} className={inputClass(false)} placeholder="Business name" />
        </Field>
        <Field label="Your role" htmlFor="tk-role" hint="optional">
          <select id="tk-role" value={form.decisionRole} onChange={set("decisionRole")} className={inputClass(false)}>
            <option value="">Select…</option>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Team size" htmlFor="tk-team" hint="optional">
          <select id="tk-team" value={form.teamSize} onChange={set("teamSize")} className={inputClass(false)}>
            <option value="">Select…</option>
            {TEAM_SIZES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Long videos per month" htmlFor="tk-volume" hint="optional">
          <select id="tk-volume" value={form.videoVolume} onChange={set("videoVolume")} className={inputClass(false)}>
            <option value="">Select…</option>
            {VOLUMES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="label mb-2 block text-text-muted">What would help most?</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {WANTS.map((w) => {
            const on = form.wantsInstall === w.value;
            return (
              <label
                key={w.value}
                className={`cursor-pointer rounded border p-4 transition-colors duration-[400ms] ease-site focus-within:outline focus-within:outline-1 focus-within:outline-offset-2 focus-within:outline-[color:var(--clr-header)] ${on ? "border-[color:var(--clr-header)] bg-[color:var(--clr-header)] text-[color:var(--clr-bg)]" : "border-divider text-ink hover:border-[color:var(--clr-header)]"}`}
              >
                <input type="radio" name="wantsInstall" value={w.value} checked={on} onChange={set("wantsInstall")} className="sr-only" />
                <span className="block">{w.label}</span>
                <span className={`p-s mt-1 block ${on ? "opacity-70" : "text-muted"}`}>{w.sub}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {error && <p role="alert" className="p-s text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className={`cta ${btn.primary} w-full`}
      >
        {loading ? "Sending…" : "Email me the toolkit"}
        <Arrow />
      </button>
      <p className="p-s text-text-muted">
        We&apos;ll email your download link and may follow up once about setup. No newsletter, no sharing. See our{" "}
        <a href="/privacy" className="underline transition-colors duration-[400ms] ease-site hover:text-primary">privacy policy</a>.
      </p>
    </form>
  );
}
