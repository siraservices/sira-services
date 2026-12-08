import type { ParsedJob } from "./parse.ts";
import { EXCLUSIONS, KEYWORDS, MIN_HOURLY_RATE } from "./profile.ts";

export type FilterResult = { keep: true } | { keep: false; reason: string };

/** Cheap rule-based screen that runs before any Claude call. */
export function screenJob(job: ParsedJob): FilterResult {
  const haystack = [job.title, job.teaser, job.skills.join(", ")].join("\n");

  for (const { reason, pattern } of EXCLUSIONS) {
    if (pattern.test(haystack)) return { keep: false, reason };
  }
  if (!KEYWORDS.some((k) => k.test(haystack))) {
    return { keep: false, reason: "no matching keyword" };
  }
  // A range like $12-$60 is kept: the client will pay above the floor.
  if (job.budgetType === "hourly" && job.hourlyMax !== null && job.hourlyMax < MIN_HOURLY_RATE) {
    return { keep: false, reason: `hourly budget under $${MIN_HOURLY_RATE}/hr` };
  }
  return { keep: true };
}
