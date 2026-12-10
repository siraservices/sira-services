/** Pure helpers for the multi-account social page (no Convex import, so tests can load it). */

export const PRICE_PER = 250;
export const VOLUME_PRICE_PER = 200;
export const VOLUME_FROM = 20;
export const MIN_SEATS = 4;

export const PLATFORMS = ["TikTok", "Instagram", "YouTube Shorts", "Facebook"] as const;

/** One "seat" = one account on one platform. */
export function monthlyPrice(accounts: number, platforms: number) {
  const a = Math.max(1, Math.floor(accounts || 0));
  const p = Math.max(1, Math.floor(platforms || 0));
  const seats = Math.max(MIN_SEATS, a * p);
  const per = seats >= VOLUME_FROM ? VOLUME_PRICE_PER : PRICE_PER;
  return { seats, per, total: seats * per, minApplied: a * p < MIN_SEATS };
}

export const ACCOUNT_RANGES = ["2 to 3", "4 to 6", "7 to 10", "More than 10", "Not sure yet"];

export type FormState = { name: string; business: string; accounts: string; email: string; phone: string };
export type Errors = Partial<Record<keyof FormState, string>>;

export const INITIAL: FormState = { name: "", business: "", accounts: "", email: "", phone: "" };
const digits = (s: string) => s.replace(/\D/g, "");

export function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!f.business.trim()) e.business = "Enter your business or brand name.";
  if (!f.accounts) e.accounts = "Pick the closest match.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email.";
  if (digits(f.phone).replace(/^1/, "").length !== 10) e.phone = "Enter a 10-digit phone number.";
  return e;
}

export function buildMessage(f: FormState, platforms: string[]): string {
  return [
    ["Form", "Multi-account social plan request (Google Ads page)"],
    ["Brand", f.business.trim()],
    ["Accounts wanted", f.accounts],
    ["Platforms", platforms.length ? platforms.join(", ") : "Not picked"],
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
