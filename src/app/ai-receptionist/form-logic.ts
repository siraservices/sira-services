/** Pure helpers for the AI receptionist lead form (no Convex import, so tests can load it). */

export const BUSINESS_TYPES = [
  "Plumbing",
  "HVAC",
  "Electrical",
  "Roofing or exteriors",
  "Cleaning",
  "Landscaping or lawn care",
  "Auto repair",
  "Salon or spa",
  "Other",
];

export type FormState = { name: string; business: string; businessType: string; email: string; phone: string };
export type Errors = Partial<Record<keyof FormState, string>>;

export const INITIAL: FormState = { name: "", business: "", businessType: "", email: "", phone: "" };
const digits = (s: string) => s.replace(/\D/g, "");

export function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!f.business.trim()) e.business = "Enter your business name.";
  if (!f.businessType) e.businessType = "Pick the closest match.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email.";
  if (digits(f.phone).replace(/^1/, "").length !== 10) e.phone = "Enter a 10-digit phone number.";
  return e;
}

export function buildMessage(f: FormState): string {
  return [
    ["Form", "AI receptionist free month (Google Ads page)"],
    ["Business", f.business.trim()],
    ["Type", f.businessType],
    ["Phone", f.phone.trim()],
  ]
    .map(([k, v]) => `• ${k}: ${v}`)
    .join("\n");
}

/** Fires a GA4/Google Ads event if a Google tag is on the page. No-op otherwise. */
export function track(event: string, params: Record<string, string> = {}) {
  const w = typeof window !== "undefined" ? (window as unknown as { gtag?: (...a: unknown[]) => void }) : undefined;
  w?.gtag?.("event", event, params);
}

