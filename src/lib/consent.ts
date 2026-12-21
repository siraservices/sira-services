/**
 * Cookie choice for the two optional things the site loads: Google Analytics
 * ("analytics") and the ChatGPT Ads pixel ("ads"). Nothing optional loads until
 * the visitor accepts it. The choice lives in localStorage on that browser.
 * Design: docs/superpowers/specs/2026-12-20-cookie-consent-design.md.
 */
export const CONSENT_KEY = "sira-cookie-choice";
export const CONSENT_VERSION = 1;
/** A choice is kept for six months, then the banner asks again. */
export const CONSENT_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;
/** Fired on `window` after a choice is saved. */
export const CONSENT_EVENT = "sira:cookie-choice";
/** Fired on `window` to reopen the banner (the footer "Cookie settings" control). */
export const OPEN_EVENT = "sira:open-cookie-settings";

export const CATEGORIES = ["analytics", "ads"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Choice = Record<Category, boolean>;
export type StoredChoice = Choice & { v: number; ts: number };
export type EffectiveConsent = Choice & { needsAnswer: boolean };

const ALL_OFF: Choice = { analytics: false, ads: false };

/** Cookies and storage keys each category's script leaves behind. */
const CATEGORY_COOKIES: Record<Category, RegExp> = {
  analytics: /^(_ga($|_)|_gid$|_gat)/,
  ads: /^(__oppref|__oppcref|__obref|__oaiq_)/,
};
const ADS_STORAGE_KEY = /oaiq/i;

export function parseStored(raw: string | null): StoredChoice | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const { v, ts, analytics, ads } = value as Record<string, unknown>;
    if (v !== CONSENT_VERSION || typeof ts !== "number" || !Number.isFinite(ts)) return null;
    if (typeof analytics !== "boolean" || typeof ads !== "boolean") return null;
    return { v, ts, analytics, ads };
  } catch {
    return null;
  }
}

/**
 * What may load right now. An explicit, unexpired choice wins. Without one,
 * everything is off; the banner asks unless the browser sends the Global
 * Privacy Control signal, which counts as a rejection.
 */
export function effectiveConsent(
  raw: string | null,
  { gpc, now }: { gpc: boolean; now: number },
): EffectiveConsent {
  const stored = parseStored(raw);
  const age = stored ? now - stored.ts : -1;
  if (stored && age >= 0 && age < CONSENT_MAX_AGE_MS) {
    return { analytics: stored.analytics, ads: stored.ads, needsAnswer: false };
  }
  return { ...ALL_OFF, needsAnswer: !gpc };
}

/** The choice for this page only, used when the browser refuses to store it. */
let unsavedRaw: string | null = null;

export function readRaw(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY) ?? unsavedRaw;
  } catch {
    return unsavedRaw;
  }
}

export function gpcOn(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  );
}

/** Expire a cookie on the host and on each parent domain it could have been set on. */
function expireCookie(name: string) {
  const parts = window.location.hostname.split(".");
  const domains = ["", window.location.hostname];
  for (let i = 0; i < parts.length - 1; i++) domains.push("." + parts.slice(i).join("."));
  for (const domain of domains) {
    document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
  }
}

function clearCategoryData(category: Category) {
  if (category === "ads") {
    try {
      (window as unknown as { oaiq?: (...args: unknown[]) => void }).oaiq?.("consent", false);
    } catch {
      /* a broken pixel must not block the visitor's choice */
    }
    for (const storage of [window.localStorage, window.sessionStorage]) {
      try {
        const keys = Array.from({ length: storage.length }, (_, i) => storage.key(i) ?? "");
        for (const key of keys) if (ADS_STORAGE_KEY.test(key)) storage.removeItem(key);
      } catch {
        /* storage blocked */
      }
    }
  }
  const names = document.cookie.split(";").map((c) => c.trim().split("=")[0]);
  for (const name of names) if (CATEGORY_COOKIES[category].test(name)) expireCookie(name);
}

/**
 * Saves the visitor's choice. Categories that were on and are now off get their
 * cookies deleted and are returned in `turnedOff`: their scripts are already
 * running, so the caller should reload the page to stop them.
 */
export function saveChoice(next: Choice, now: number = Date.now()): { turnedOff: Category[] } {
  const before = effectiveConsent(readRaw(), { gpc: false, now });
  const record: StoredChoice = { v: CONSENT_VERSION, ts: now, analytics: next.analytics, ads: next.ads };
  const raw = JSON.stringify(record);
  try {
    window.localStorage.setItem(CONSENT_KEY, raw);
    unsavedRaw = null;
  } catch {
    unsavedRaw = raw; // storage blocked: the choice lasts until the page is left
  }
  const turnedOff = CATEGORIES.filter((c) => before[c] && !next[c]);
  turnedOff.forEach(clearCategoryData);
  window.dispatchEvent(new Event(CONSENT_EVENT));
  return { turnedOff };
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
