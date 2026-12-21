/**
 * Cookie choice rules: what counts as a valid stored choice, when it expires,
 * how the browser privacy signal is treated, and what turning a category off
 * cleans up. See docs/superpowers/specs/2026-12-20-cookie-consent-design.md.
 */
import {
  CONSENT_EVENT,
  CONSENT_KEY,
  CONSENT_MAX_AGE_MS,
  OPEN_EVENT,
  effectiveConsent,
  openCookieSettings,
  parseStored,
  saveChoice,
} from "@/lib/consent";

const NOW = Date.UTC(2026, 11, 20);
const stored = (over: Record<string, unknown> = {}) =>
  JSON.stringify({ v: 1, ts: NOW, analytics: true, ads: true, ...over });

function cookieNames() {
  return document.cookie
    .split(";")
    .map((c) => c.trim().split("=")[0])
    .filter(Boolean);
}

beforeEach(() => {
  window.localStorage.clear();
  for (const name of cookieNames()) document.cookie = `${name}=; Max-Age=0; path=/`;
  delete (window as unknown as { oaiq?: unknown }).oaiq;
});

describe("parseStored", () => {
  it("reads a valid choice", () => {
    expect(parseStored(stored({ ads: false }))).toEqual({ v: 1, ts: NOW, analytics: true, ads: false });
  });

  it.each([
    ["nothing stored", null],
    ["text that is not JSON", "yes please"],
    ["an older version", stored({ v: 0 })],
    ["a missing category", JSON.stringify({ v: 1, ts: NOW, analytics: true })],
    ["a non-boolean category", stored({ ads: "true" })],
    ["a missing time", JSON.stringify({ v: 1, analytics: true, ads: true })],
    ["a JSON null", "null"],
  ])("ignores %s", (_label, raw) => {
    expect(parseStored(raw)).toBeNull();
  });
});

describe("effectiveConsent", () => {
  it("is off and asks when nothing is stored", () => {
    expect(effectiveConsent(null, { gpc: false, now: NOW })).toEqual({
      analytics: false,
      ads: false,
      needsAnswer: true,
    });
  });

  it("uses a stored choice and does not ask again", () => {
    expect(effectiveConsent(stored({ ads: false }), { gpc: false, now: NOW })).toEqual({
      analytics: true,
      ads: false,
      needsAnswer: false,
    });
  });

  it("keeps a choice until six months have passed, then asks again with everything off", () => {
    const justInside = NOW + CONSENT_MAX_AGE_MS - 1;
    expect(effectiveConsent(stored(), { gpc: false, now: justInside }).needsAnswer).toBe(false);
    expect(effectiveConsent(stored(), { gpc: false, now: NOW + CONSENT_MAX_AGE_MS })).toEqual({
      analytics: false,
      ads: false,
      needsAnswer: true,
    });
  });

  it("treats the browser privacy signal as a rejection without asking", () => {
    expect(effectiveConsent(null, { gpc: true, now: NOW })).toEqual({
      analytics: false,
      ads: false,
      needsAnswer: false,
    });
  });

  it("lets an explicit choice win over the browser privacy signal", () => {
    expect(effectiveConsent(stored(), { gpc: true, now: NOW })).toEqual({
      analytics: true,
      ads: true,
      needsAnswer: false,
    });
  });

  it("does not trust a choice dated in the future", () => {
    const future = stored({ ts: NOW + 24 * 60 * 60 * 1000 });
    expect(effectiveConsent(future, { gpc: false, now: NOW }).needsAnswer).toBe(true);
  });
});

describe("saveChoice", () => {
  it("stores the choice with the time and tells the page", () => {
    const heard = jest.fn();
    window.addEventListener(CONSENT_EVENT, heard);
    const result = saveChoice({ analytics: true, ads: false }, NOW);
    window.removeEventListener(CONSENT_EVENT, heard);

    expect(JSON.parse(window.localStorage.getItem(CONSENT_KEY) as string)).toEqual({
      v: 1,
      ts: NOW,
      analytics: true,
      ads: false,
    });
    expect(heard).toHaveBeenCalledTimes(1);
    expect(result.turnedOff).toEqual([]);
  });

  it("reports nothing turned off for a first-time rejection", () => {
    expect(saveChoice({ analytics: false, ads: false }, NOW).turnedOff).toEqual([]);
  });

  it("deletes Google Analytics cookies when analytics is turned off", () => {
    saveChoice({ analytics: true, ads: true }, NOW);
    document.cookie = "_ga=GA1.1.1; path=/";
    document.cookie = "_ga_ABC123=GS1.1.1; path=/";
    document.cookie = "_gid=GA1.1.2; path=/";
    document.cookie = "__oppref=click; path=/";
    document.cookie = "theme=dark; path=/";

    const result = saveChoice({ analytics: false, ads: true }, NOW);

    expect(result.turnedOff).toEqual(["analytics"]);
    expect(cookieNames().sort()).toEqual(["__oppref", "theme"]);
  });

  it("stops the ads pixel and deletes its cookies and storage when advertising is turned off", () => {
    saveChoice({ analytics: true, ads: true }, NOW);
    const oaiq = jest.fn();
    (window as unknown as { oaiq: unknown }).oaiq = oaiq;
    document.cookie = "__oppref=click; path=/";
    document.cookie = "__oppcref=click; path=/";
    document.cookie = "__obref=browser; path=/";
    document.cookie = "__oaiq_consent=true; path=/";
    document.cookie = "_ga=GA1.1.1; path=/";
    window.localStorage.setItem("oaiq_consent", "true");

    const result = saveChoice({ analytics: true, ads: false }, NOW);

    expect(result.turnedOff).toEqual(["ads"]);
    expect(oaiq).toHaveBeenCalledWith("consent", false);
    expect(cookieNames()).toEqual(["_ga"]);
    expect(window.localStorage.getItem("oaiq_consent")).toBeNull();
    expect(window.localStorage.getItem(CONSENT_KEY)).not.toBeNull();
  });

  it("still saves when the ads pixel throws", () => {
    saveChoice({ analytics: true, ads: true }, NOW);
    (window as unknown as { oaiq: unknown }).oaiq = () => {
      throw new Error("pixel broke");
    };
    expect(saveChoice({ analytics: false, ads: false }, NOW).turnedOff).toEqual(["analytics", "ads"]);
  });

  it("does not count an expired choice as something to turn off", () => {
    saveChoice({ analytics: true, ads: true }, NOW - CONSENT_MAX_AGE_MS);
    expect(saveChoice({ analytics: false, ads: false }, NOW).turnedOff).toEqual([]);
  });
});

describe("openCookieSettings", () => {
  it("asks the banner to open", () => {
    const heard = jest.fn();
    window.addEventListener(OPEN_EVENT, heard);
    openCookieSettings();
    window.removeEventListener(OPEN_EVENT, heard);
    expect(heard).toHaveBeenCalledTimes(1);
  });
});
