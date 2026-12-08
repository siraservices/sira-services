// Dry run: pushes saved real alert emails through the same parse, screen,
// score and draft code the live agent uses, and prints the Telegram messages
// it WOULD send. It sends nothing and writes nothing.
//
//   npm run dry-run              needs DEEPSEEK_API_KEY (costs a few cents)
//   npm run dry-run -- --no-llm  parse and screen only, free
import { readFileSync } from "node:fs";
import { assessJob, DEFAULT_MODEL } from "../supabase/functions/_shared/draft.ts";
import { screenJob } from "../supabase/functions/_shared/filter.ts";
import { summaryMessage } from "../supabase/functions/_shared/messages.ts";
import { parseAlertEmail } from "../supabase/functions/_shared/parse.ts";
import { MIN_FIT_SCORE } from "../supabase/functions/_shared/profile.ts";

const noLlm = process.argv.includes("--no-llm");
const fixtures: { id: string; subject: string; receivedAt: string; body: string }[] = JSON.parse(
  readFileSync(new URL("../fixtures/alerts.json", import.meta.url), "utf8"),
);
const key = process.env.DEEPSEEK_API_KEY ?? "";
if (!noLlm && !key) throw new Error("Set DEEPSEEK_API_KEY, or pass --no-llm");
const client = noLlm ? null : { apiKey: key, model: process.env.LLM_MODEL || DEFAULT_MODEL };
const rule = "=".repeat(64);
let alerts = 0;

for (const f of fixtures) {
  const job = parseAlertEmail(f.body, f.subject);
  console.log(`\n${rule}\n${f.subject}`);
  if (!job) {
    console.log("-> ERROR: could not parse");
    continue;
  }
  const screen = screenJob(job);
  if (!screen.keep) {
    console.log(`-> FILTERED before the model: ${screen.reason}`);
    continue;
  }
  if (!client) {
    console.log(`-> PASSES screen (${job.budget}; ${job.client.country}; ${job.client.spent ?? "?"} spent). The model would score it next.`);
    continue;
  }
  const started = Date.now();
  const a = await assessJob(client, job);
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  if (a.disqualified) {
    console.log(`-> DISQUALIFIED by the model (${secs}s): ${a.disqualified_reason}`);
    continue;
  }
  if (a.score < MIN_FIT_SCORE) {
    console.log(`-> LOW SCORE ${a.score}/10 (${secs}s): ${a.score_reason}`);
    continue;
  }
  alerts++;
  console.log(`-> ALERT #${alerts} (model took ${secs}s)\n`);
  console.log("--- Telegram message 1 (summary) ---");
  console.log(
    summaryMessage({ job, score: a.score, scoreReason: a.score_reason, attachId: a.attach_id, attachReason: a.attach_reason, emailReceivedAt: new Date(f.receivedAt) })
      .replace(/<\/?b>/g, "")
      .replace(/&amp;/g, "&"),
  );
  console.log(`\n--- Telegram message 2 (draft, ${a.draft.trim().split(/\s+/).length} words) [Approve] [Modify] [Skip] ---`);
  console.log(a.draft);
}
console.log(`\n${rule}\n${fixtures.length} emails, ${alerts} alerts${noLlm ? " (model skipped)" : ""}`);
