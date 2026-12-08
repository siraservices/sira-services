// Receives button taps and replies from the Telegram bot. It only ever edits
// drafts and messages Julio; it never contacts Upwork.
import { DEFAULT_MODEL, redraft } from "../_shared/draft.ts";
import { approvedMessage, attachLabel, draftButtons, esc } from "../_shared/messages.ts";
import { applyProfile, DEFAULT_DAILY_CAP } from "../_shared/profile.ts";
import { type JobRow, Store } from "../_shared/store.ts";
import { Telegram } from "../_shared/telegram.ts";

const env = (k: string) => Deno.env.get(k) ?? "";
const need = (k: string) => {
  const v = env(k);
  if (!v) throw new Error(`Missing env var ${k}`);
  return v;
};

// deno-lint-ignore no-explicit-any
declare const EdgeRuntime: any;

Deno.serve(async (req) => {
  const store = new Store(need("SUPABASE_URL"), need("SUPABASE_SERVICE_ROLE_KEY"));
  if (req.headers.get("x-telegram-bot-api-secret-token") !== (await store.secret("upwork_webhook_secret"))) {
    return new Response("forbidden", { status: 403 });
  }
  applyProfile(await store.profile());
  const update = await req.json();
  // Answer Telegram at once and finish the work in the background, so a slow
  // redraft never triggers a webhook retry.
  const work = handle(update, store).catch((err) => console.error("telegram-webhook failed", err));
  if (typeof EdgeRuntime !== "undefined") EdgeRuntime.waitUntil(work);
  else await work;
  return new Response("ok");
});

// deno-lint-ignore no-explicit-any
async function handle(update: any, store: Store) {
  const chatId = String(update.message?.chat?.id ?? update.callback_query?.message?.chat?.id ?? "");
  const owner = env("TELEGRAM_CHAT_ID");
  if (!chatId) return;

  if (chatId !== owner) {
    // Setup helper: tell whoever sends /start their chat id. Everything else from strangers is ignored.
    if (update.message?.text === "/start") {
      await new Telegram(need("TELEGRAM_BOT_TOKEN"), chatId).send(`Your chat ID is ${chatId}`);
    }
    return;
  }

  const telegram = new Telegram(need("TELEGRAM_BOT_TOKEN"), owner);

  if (update.callback_query) return onButton(update.callback_query, telegram, store);
  const text: string = update.message?.text?.trim() ?? "";
  if (!text) return;
  if (text.startsWith("/")) return onCommand(text, telegram, store);
  return onReply(text, update.message.reply_to_message?.message_id, telegram, store);
}

// deno-lint-ignore no-explicit-any
async function onButton(cb: any, telegram: Telegram, store: Store) {
  const [action, jobId] = String(cb.data ?? "").split(":");
  const row = await store.get(jobId);
  if (!row?.draft) return telegram.answerCallback(cb.id, "That job is no longer available.");

  if (action === "a") {
    await store.update(jobId, { status: "approved", awaiting_edit: false });
    await telegram.answerCallback(cb.id, "Approved");
    if (row.draft_message_id) await telegram.clearButtons(row.draft_message_id);
    await telegram.send(approvedMessage(row.draft), { html: true });
    await telegram.send(
      `Tap the block above to copy it, then submit here:\n${row.job?.link ?? ""}\nAttach: ${esc(attachLabel(row.attach_id))}`,
      { html: true },
    );
  } else if (action === "m") {
    await store.setAwaitingEdit(jobId);
    await telegram.answerCallback(cb.id);
    await telegram.send("Tell me what to change, paste the full job post, or send your own version.", {
      reply_to: row.draft_message_id ?? undefined,
    });
  } else if (action === "s") {
    await store.update(jobId, { status: "skipped", awaiting_edit: false });
    await telegram.answerCallback(cb.id, "Skipped");
    if (row.draft_message_id) await telegram.clearButtons(row.draft_message_id);
  }
}

async function onCommand(text: string, telegram: Telegram, store: Store) {
  const cmd = text.split(/[\s@]/)[0];
  if (cmd === "/pause") {
    await store.setPaused(true);
    return telegram.send("Paused. No emails will be read and no alerts sent until you send /resume.");
  }
  if (cmd === "/resume") {
    await store.setPaused(false);
    return telegram.send("Running. I check Gmail every minute.");
  }
  if (cmd === "/status") {
    const cap = Number(env("DAILY_ALERT_CAP")) || DEFAULT_DAILY_CAP;
    return telegram.send(
      `${(await store.isPaused()) ? "Paused" : "Running"}. Alerts today: ${await store.alertsToday()} of ${cap}.`,
    );
  }
  return telegram.send("Commands: /pause, /resume, /status");
}

async function onReply(text: string, replyTo: number | undefined, telegram: Telegram, store: Store) {
  const row: JobRow | null = await store.findEditTarget(replyTo);
  if (!row?.job || !row.draft) {
    return telegram.send("There is no open draft to change. Reply to a draft message, or wait for the next alert.");
  }
  await telegram.typing();
  const llm = { apiKey: need("DEEPSEEK_API_KEY"), model: env("LLM_MODEL") || DEFAULT_MODEL };
  const result = await redraft(llm, {
    job: row.job,
    fullPost: row.full_post,
    currentDraft: row.draft,
    message: text,
  });
  if (row.draft_message_id) await telegram.clearButtons(row.draft_message_id);
  if (result.attach_id !== row.attach_id) {
    await telegram.send(`Attach instead: ${esc(attachLabel(result.attach_id))}\nWhy: ${esc(result.attach_reason)}`, { html: true });
  }
  const draftMessageId = await telegram.send(result.draft, { reply_markup: draftButtons(row.job_id) });
  await store.update(row.job_id, {
    draft: result.draft,
    attach_id: result.attach_id,
    attach_reason: result.attach_reason,
    draft_message_id: draftMessageId,
    awaiting_edit: false,
    ...(result.kind === "job_post" ? { full_post: text } : {}),
  });
}
