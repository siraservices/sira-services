import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { screenJob } from "../supabase/functions/_shared/filter.ts";
import { extractBody } from "../supabase/functions/_shared/gmail.ts";
import { approvedMessage, summaryMessage } from "../supabase/functions/_shared/messages.ts";
import { parseAlertEmail, type ParsedJob } from "../supabase/functions/_shared/parse.ts";
import { startOfDayET } from "../supabase/functions/_shared/store.ts";

const fixtures: { id: string; subject: string; body: string }[] = JSON.parse(
  readFileSync(new URL("../fixtures/alerts.json", import.meta.url), "utf8"),
);
const parse = (id: string) => {
  const f = fixtures.find((x) => x.id === id)!;
  return parseAlertEmail(f.body, f.subject)!;
};

describe("parseAlertEmail (real alert emails)", () => {
  it("parses an hourly job with a full client line", () => {
    const job = parse("1a255cdec1c84315");
    expect(job).toMatchObject({
      jobId: "022130290447611685132",
      link: "https://www.upwork.com/jobs/~022130290447611685132",
      title: "AI Automation Engineer – Intelligent B2B Outreach & Business Development System",
      budgetType: "hourly",
      budget: "Hourly $12-$60",
      hourlyMin: 12,
      hourlyMax: 60,
      estTime: "1 to 3 months",
      postedLabel: "Tue, Dec 08",
      skills: ["Graphic Design", "Marketing Strategy"],
      client: { paymentVerified: true, rating: 4.97, spent: "$67K", country: "United Arab Emirates" },
    });
    expect(job.teaser).toContain("Immediate start");
    expect(job.teaser).not.toContain("upwork.com");
  });

  it("parses a fixed-price job and a client line without a rating", () => {
    const job = parse("1a254a6931ef326b");
    expect(job).toMatchObject({
      budgetType: "fixed",
      budget: "Fixed $3,000",
      fixedAmount: 3000,
      client: { rating: null, spent: "$300", country: "USA" },
    });
    expect(job.title).toBe("Senior AI Systems Architect – Multi-LLM Orchestrat");
  });

  it("ignores the '+4 more' skills line", () => {
    expect(parse("1a2541bb1383025f").skills).toEqual(["n8n", "CRM Automation", "AI Automation", "Deployment Automation"]);
  });

  it("returns null when there is no job link", () => {
    expect(parseAlertEmail("Your proposal was declined")).toBeNull();
  });
});

describe("screenJob", () => {
  const reason = (id: string) => {
    const r = screenJob(parse(id));
    return r.keep ? "keep" : r.reason;
  };
  it("keeps Claude, n8n, LLM and AI automation jobs", () => {
    for (const id of ["1a255cdec1c84315", "1a250ca627cb4076", "1a254a6931ef326b", "1a2541bb1383025f", "1a24241e8a989805"]) {
      expect(reason(id), id).toBe("keep");
    }
  });
  it("drops data annotation work", () => {
    expect(reason("1a2566550a7a3e0e")).toBe("AI training / data labeling work");
  });

  const base: ParsedJob = { ...parse("1a250ca627cb4076") };
  it("drops jobs with no matching keyword", () => {
    expect(screenJob({ ...base, title: "Wix site for a salon", teaser: "Need a designer", skills: ["Wix"] })).toEqual({
      keep: false,
      reason: "no matching keyword",
    });
  });
  it("drops hourly jobs that top out under $15/hr, but keeps ranges that reach it", () => {
    expect(screenJob({ ...base, hourlyMin: 5, hourlyMax: 12 })).toMatchObject({ keep: false });
    expect(screenJob({ ...base, hourlyMin: 12, hourlyMax: 60 })).toEqual({ keep: true });
  });
  it.each([
    ["Looking for an account partner for our AI agent agency", "asks for an account partner"],
    ["Need a US person to attend client meetings for our LLM startup", "asks for a US person to front meetings"],
    ["n8n expert, we will need remote access to your computer via AnyDesk", "asks for remote access to my computer"],
    ["Mercor is hiring AI agent evaluators", "AI training / data labeling work"],
  ])("drops: %s", (teaser, expected) => {
    expect(screenJob({ ...base, teaser })).toEqual({ keep: false, reason: expected });
  });
});

describe("messages", () => {
  it("builds a phone-sized summary with every field", () => {
    const text = summaryMessage({
      job: parse("1a250ca627cb4076"),
      score: 8,
      scoreReason: "n8n build for a verified US client",
      attachId: "email-classifier",
      attachReason: "Same pattern: files in, structured output out",
      emailReceivedAt: new Date("2026-12-07T13:56:07Z"),
    });
    expect(text).toContain("<b>n8n + Excel Developer for Insurance Renewals</b>");
    expect(text).toContain("Fit 8/10");
    expect(text).toContain("Budget: Hourly $20-$40 · 1 to 3 months");
    expect(text).toContain("Client: United States · $4K spent · payment verified");
    expect(text).toContain("Alert email: 8:56 AM ET (posted Mon, Dec 07)");
    expect(text).toContain("Attach: AI Email Classification for Industrial Manufacturer (portfolio)");
    expect(text).toContain("https://www.upwork.com/jobs/~022129937930731679872");
    expect(text.length).toBeLessThan(900);
  });
  it("escapes HTML in the approved copy block", () => {
    expect(approvedMessage("a < b & c")).toBe("<pre>a &lt; b &amp; c</pre>");
  });
});

describe("gmail body extraction", () => {
  const b64 = (s: string) => Buffer.from(s).toString("base64url");
  it("prefers the text/plain part", () => {
    const payload = { mimeType: "multipart/alternative", parts: [
      { mimeType: "text/plain", body: { data: b64("plain – body") } },
      { mimeType: "text/html", body: { data: b64("<p>html</p>") } },
    ] };
    expect(extractBody(payload)).toBe("plain – body");
  });
  it("falls back to HTML in a shape the parser can read", () => {
    const html = `<div><a href="https://www.upwork.com/jobs/~0123?link=title">Build an AI agent</a></div><div>Hourly: $50.00 - $90.00 &middot; Posted Tue</div>`;
    const job = parseAlertEmail(extractBody({ mimeType: "text/html", body: { data: b64(html) } }));
    expect(job).toMatchObject({ jobId: "0123", title: "Build an AI agent", hourlyMax: 90 });
  });
});

describe("startOfDayET", () => {
  it("returns midnight Eastern for the current ET day", () => {
    expect(startOfDayET(new Date("2026-12-08T13:18:07Z")).toISOString()).toBe("2026-12-08T05:00:00.000Z");
    // 03:30 UTC is still the previous evening in New York.
    expect(startOfDayET(new Date("2026-07-02T03:30:00Z")).toISOString()).toBe("2026-07-01T04:00:00.000Z");
  });
});

describe("applyProfile", () => {
  it("overlays saved prices and attach items and ignores malformed input", async () => {
    const { applyProfile, profile } = await import("../supabase/functions/_shared/profile.ts");
    const before = { ...profile };
    applyProfile(null);
    applyProfile({ prices: "", attach_items: [{ id: 1 }] });
    expect(profile).toEqual(before);
    applyProfile({
      prices: "- Hourly: $1/hr",
      attach_items: [{ id: "x", title: "T", summary: "S", video_url: "https://example.com/v" }, { id: "y", title: "T2", summary: "S2", video_url: "javascript:1" }],
    });
    expect(profile.prices).toBe("- Hourly: $1/hr");
    expect(profile.attachItems).toEqual([
      { id: "x", kind: "portfolio", title: "T", summary: "S", tags: [], video_url: "https://example.com/v" },
      { id: "y", kind: "portfolio", title: "T2", summary: "S2", tags: [] },
    ]);
    Object.assign(profile, before);
  });
});
