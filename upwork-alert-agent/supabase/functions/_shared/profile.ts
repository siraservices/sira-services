// Defaults for everything you are likely to tune. Prices and the attach list
// can be changed without a redeploy by saving a `profile` row in the
// `upwork_agent_state` table (see README, "Changing settings"); the rest needs
// a redeploy of both functions.

export interface AttachItem {
  id: string;
  kind: "portfolio" | "certificate" | "past_job";
  title: string;
  /** One or two lines: what it was, the stack, the result. The model only knows what is written here. */
  summary: string;
  tags: string[];
  /** Optional link to a build proof video. When set, the letter ends with it. */
  video_url?: string;
}

/**
 * Items the model may recommend attaching and cite as the "one relevant past
 * project". It is told never to invent items outside this list.
 *
 * TODO(Julio): replace or extend this with your real Upwork portfolio
 * projects, certificates and past Upwork jobs. Only the first entry was taken
 * from the case study on sira.services; the list is deliberately short so
 * nothing unverified gets cited to a client.
 */
export const ATTACH_ITEMS: AttachItem[] = [
  {
    id: "email-classifier",
    kind: "portfolio",
    title: "AI Email Classification for Industrial Manufacturer",
    summary:
      "Claude-based classifier that sorts inbound customer emails into 10 business categories with confidence scores. Delivered as a production REST API (FastAPI, Docker) with full handover docs.",
    tags: ["claude-api", "llm", "automation", "email", "python", "fastapi"],
  },
];

export const PRICES = `
- Ad hoc / hourly work: $32.50/hr
- One workflow: $1,500 fixed
- Multi-tool automation: from $3,500
- Custom agent: from $5,000
- Computer vision discovery: $750
`.trim();

/** A job must mention at least one of these (title, teaser or skills). */
export const KEYWORDS: RegExp[] = [
  /\bclaude\b/i,
  /\banthropic\b/i,
  /\bmcp\b/i,
  /\bai[\s-]agents?\b/i,
  /\bagentic\b/i,
  /\bai[\s-]automations?\b/i,
  /\bn8n\b/i,
  /\bllms?\b/i,
  /\bvoice[\s-](ai|agents?|bots?)\b/i,
  /\bai[\s-]voice\b/i,
  /\bcomputer[\s-]vision\b/i,
];

/** Any match drops the job before the model is called. */
export const EXCLUSIONS: { reason: string; pattern: RegExp }[] = [
  {
    reason: "AI training / data labeling work",
    pattern:
      /\bdata[\s-]?annotat|\bannotators?\b|\bdata[\s-]label+ing\b|\blabel+ing (data|images|platform)|\bai (model )?train(er|ing)\b|\btrain(ing)? ai models?\b|\boutlier\b|\bmercor\b|\balignerr\b/i,
  },
  {
    reason: "asks for an account partner",
    pattern:
      /\baccount partner\b|\b(rent|lease|borrow|share|use) (your|my|an?) (upwork |freelancer )?(account|profile)\b/i,
  },
  {
    reason: "asks for a US person to front meetings",
    pattern:
      /\b(us|u\.s\.|american)[\s-](person|citizen|resident|based (person|developer|partner)) to (attend|front|join|take|handle)\b|\bfront (the )?(meetings|interviews|calls)\b|\b(attend|join|take) (meetings|interviews|calls) on (my|our) behalf\b/i,
  },
  {
    reason: "asks for remote access to my computer",
    pattern: /\bremote access\b|\banydesk\b|\bteamviewer\b|\bremote desktop\b/i,
  },
];

export interface Profile {
  prices: string;
  attachItems: AttachItem[];
}

/** The live profile. Starts as the defaults above; `applyProfile` overlays the saved row. */
export const profile: Profile = { prices: PRICES, attachItems: ATTACH_ITEMS };

/** Overlays a saved `{ prices, attach_items }` row. Anything missing or malformed keeps its default. */
export function applyProfile(saved: unknown): void {
  if (!saved || typeof saved !== "object") return;
  const { prices, attach_items } = saved as { prices?: unknown; attach_items?: unknown };
  if (typeof prices === "string" && prices.trim()) profile.prices = prices.trim();
  if (Array.isArray(attach_items)) {
    const items = attach_items
      .filter((i) => i && typeof i.id === "string" && typeof i.title === "string" && typeof i.summary === "string")
      .map((i) => ({
        id: i.id,
        kind: ["portfolio", "certificate", "past_job"].includes(i.kind) ? i.kind : "portfolio",
        title: i.title,
        summary: i.summary,
        tags: Array.isArray(i.tags) ? i.tags.map(String) : [],
        ...(typeof i.video_url === "string" && /^https:\/\//.test(i.video_url) ? { video_url: i.video_url } : {}),
      }));
    if (items.length) profile.attachItems = items;
  }
}

export const MIN_HOURLY_RATE = 15;
export const MIN_FIT_SCORE = 7;
export const DEFAULT_DAILY_CAP = 12;
/** Alert emails older than this are logged but never alerted (protects against a backlog on first run). */
export const MAX_EMAIL_AGE_MINUTES = 30;
export const PROPOSAL_OPENER = "Not a template: I read your post, and here's how I'd build it.";
