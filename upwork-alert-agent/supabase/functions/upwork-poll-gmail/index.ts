// Runs every minute (pg_cron). Reads new Upwork alert emails, screens and
// scores them (DeepSeek), and sends keepers to Telegram. It never contacts Upwork.
import { assessJob, DEFAULT_MODEL } from "../_shared/draft.ts";
import { screenJob } from "../_shared/filter.ts";
import { Gmail } from "../_shared/gmail.ts";
import { draftButtons, summaryMessage } from "../_shared/messages.ts";
import { parseAlertEmail } from "../_shared/parse.ts";
import { applyProfile, DEFAULT_DAILY_CAP, MAX_EMAIL_AGE_MINUTES, MIN_FIT_SCORE } from "../_shared/profile.ts";
import { Store } from "../_shared/store.ts";
import { smsPing, Telegram } from "../_shared/telegram.ts";

const env = (k: string) => Deno.env.get(k) ?? "";
const need = (k: string) => {
  const v = env(k);
  if (!v) throw new Error(`Missing env var ${k}`);
  return v;
};

Deno.serve(async (req) => {
  try {
    const store = new Store(need("SUPABASE_URL"), need("SUPABASE_SERVICE_ROLE_KEY"));
    if (req.headers.get("x-cron-secret") !== (await store.secret("upwork_cron_secret"))) {
      return new Response("forbidden", { status: 403 });
    }
    // One-time setup call: points the Telegram bot at the webhook function.
    if (new URL(req.url).searchParams.get("setup") === "telegram") {
      const res = await fetch(`https://api.telegram.org/bot${need("TELEGRAM_BOT_TOKEN")}/setWebhook`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          url: `${need("SUPABASE_URL")}/functions/v1/upwork-telegram-webhook`,
          secret_token: await store.secret("upwork_webhook_secret"),
          allowed_updates: ["message", "callback_query"],
        }),
      });
      return Response.json(await res.json(), { status: res.status });
    }
    return Response.json(await run(store));
  } catch (err) {
    console.error("poll-gmail failed", err);
    return Response.json({ error: String(err) }, { status: 500 });
  }
});

async function run(store: Store) {
  if (await store.isPaused()) return { paused: true };
  applyProfile(await store.profile());

  const gmail = new Gmail({
    clientId: need("GOOGLE_CLIENT_ID"),
    clientSecret: need("GOOGLE_CLIENT_SECRET"),
    refreshToken: need("GOOGLE_REFRESH_TOKEN"),
  });
  const telegram = new Telegram(need("TELEGRAM_BOT_TOKEN"), need("TELEGRAM_CHAT_ID"));
  const llm = { apiKey: need("DEEPSEEK_API_KEY"), model: env("LLM_MODEL") || DEFAULT_MODEL };
  const cap = Number(env("DAILY_ALERT_CAP")) || DEFAULT_DAILY_CAP;

  const ids = await gmail.listAlertIds();
  const seen = await store.seenMessageIds(ids);
  const fresh = ids.filter((id) => !seen.has(id)).reverse(); // oldest first
  const counts: Record<string, number> = {};
  const tally = (s: string) => (counts[s] = (counts[s] ?? 0) + 1);
  let alertsToday = await store.alertsToday();

  for (const id of fresh) {
    const email = await gmail.getAlert(id);
    const job = parseAlertEmail(email.body, email.subject);
    const base = { gmail_message_id: id, email_received_at: email.receivedAt.toISOString() };

    if (!job) {
      await store.insert({ ...base, job_id: `msg:${id}`, title: email.subject, status: "error", status_reason: "could not parse alert email" });
      tally("error");
      continue;
    }
    const row = { ...base, job_id: job.jobId, title: job.title, job };
    const log = async (status: string, status_reason: string, extra = {}) => {
      // insert() returning false means this job id is already recorded: a duplicate alert.
      if (!(await store.insert({ ...row, status, status_reason, ...extra }))) {
        await store.insert({ ...base, job_id: `msg:${id}`, title: job.title, status: "duplicate", status_reason: `same job as ${job.jobId}` });
      }
      tally(status);
    };

    const ageMin = (Date.now() - email.receivedAt.getTime()) / 60000;
    if (ageMin > MAX_EMAIL_AGE_MINUTES) {
      await log("stale", `email was ${Math.round(ageMin)} min old when first seen`);
      continue;
    }
    const screen = screenJob(job);
    if (!screen.keep) {
      await log("filtered", screen.reason);
      continue;
    }
    if (alertsToday >= cap) {
      await log("capped", `daily cap of ${cap} reached`);
      continue;
    }

    // Claim the job before the slow steps so an overlapping run cannot alert it twice.
    if (!(await store.insert({ ...row, status: "processing" }))) {
      await store.insert({ ...base, job_id: `msg:${id}`, title: job.title, status: "duplicate", status_reason: `same job as ${job.jobId}` });
      tally("duplicate");
      continue;
    }
    try {
      const a = await assessJob(llm, job);
      const scored = { score: a.score, score_reason: a.score_reason };
      if (a.disqualified) {
        await store.update(job.jobId, { ...scored, status: "filtered", status_reason: a.disqualified_reason });
        tally("filtered");
        continue;
      }
      if (a.score < MIN_FIT_SCORE || !a.draft.trim()) {
        await store.update(job.jobId, { ...scored, status: "low_score", status_reason: a.score_reason });
        tally("low_score");
        continue;
      }
      await telegram.send(
        summaryMessage({ job, score: a.score, scoreReason: a.score_reason, attachId: a.attach_id, attachReason: a.attach_reason, emailReceivedAt: email.receivedAt }),
        { html: true },
      );
      const draftMessageId = await telegram.send(a.draft, { reply_markup: draftButtons(job.jobId) });
      await store.update(job.jobId, {
        ...scored,
        status: "alerted",
        attach_id: a.attach_id,
        attach_reason: a.attach_reason,
        draft: a.draft,
        draft_message_id: draftMessageId,
        alerted_at: new Date().toISOString(),
      });
      alertsToday++;
      tally("alerted");
      await smsPing(
        { sid: env("TWILIO_ACCOUNT_SID"), token: env("TWILIO_AUTH_TOKEN"), from: env("TWILIO_FROM"), to: env("SMS_PING_TO") },
        `Upwork alert (fit ${a.score}/10): ${job.title}. Draft is in Telegram.`,
      );
    } catch (err) {
      console.error("job failed", job.jobId, err);
      await store.update(job.jobId, { status: "error", status_reason: String(err).slice(0, 500) });
      tally("error");
    }
  }
  return { checked: ids.length, new: fresh.length, ...counts };
}
