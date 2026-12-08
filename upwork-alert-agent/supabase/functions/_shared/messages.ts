// Builds the text of each Telegram message. Kept free of network code so the
// dry run prints exactly what the bot would send.
import type { ParsedJob } from "./parse.ts";
import { profile } from "./profile.ts";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function attachLabel(id: string | null): string {
  const item = profile.attachItems.find((i) => i.id === id);
  return item ? `${item.title} (${item.kind.replace("_", " ")})` : "none chosen";
}

export function formatET(d: Date): string {
  return (
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      minute: "2-digit",
    }).format(d) + " ET"
  );
}

/** Message 1: everything about the job except the draft. HTML parse mode. */
export function summaryMessage(a: {
  job: ParsedJob;
  score: number;
  scoreReason: string;
  attachId: string | null;
  attachReason: string;
  emailReceivedAt: Date;
}): string {
  const c = a.job.client;
  const client = [
    c.country ?? "Country n/a",
    c.spent ? `${c.spent} spent` : "spend n/a",
    c.rating ? `${c.rating}★` : null,
    c.paymentVerified === true ? "payment verified" : c.paymentVerified === false ? "payment NOT verified" : null,
  ]
    .filter(Boolean)
    .join(" · ");
  return [
    `<b>${esc(a.job.title)}</b>`,
    `Fit ${a.score}/10: ${esc(a.scoreReason)}`,
    "",
    `Budget: ${esc(a.job.budget)}${a.job.estTime ? ` · ${esc(a.job.estTime)}` : ""}`,
    `Client: ${esc(client)}`,
    `Alert email: ${formatET(a.emailReceivedAt)}${a.job.postedLabel ? ` (posted ${esc(a.job.postedLabel)})` : ""}`,
    "Connects: not in the alert email",
    "",
    `Attach: ${esc(attachLabel(a.attachId))}`,
    `Why: ${esc(a.attachReason)}`,
    "",
    a.job.link,
  ].join("\n");
}

export function draftButtons(jobId: string) {
  return {
    inline_keyboard: [
      [
        { text: "Approve", callback_data: `a:${jobId}` },
        { text: "Modify", callback_data: `m:${jobId}` },
        { text: "Skip", callback_data: `s:${jobId}` },
      ],
    ],
  };
}

/** Final copy: a <pre> block, which Telegram copies whole with one tap. */
export const approvedMessage = (draft: string) => `<pre>${esc(draft)}</pre>`;
