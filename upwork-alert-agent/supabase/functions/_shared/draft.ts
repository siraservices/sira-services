import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import type { ParsedJob } from "./parse.ts";
import { ATTACH_ITEMS, PRICES, PROPOSAL_OPENER } from "./profile.ts";

const FALLBACK_BETA = "server-side-fallback-2026-07-01";

const SYSTEM = `
You work for Julio, who runs Sira (sira.services), an AI automation agency. He builds Claude and LLM integrations, AI agents, MCP servers, n8n automations, voice AI and computer vision systems for clients, and wins work on Upwork.

Julio reads every proposal you draft on his phone and submits it himself, often within minutes of the job being posted. Speed matters, so the draft must be close to ready, and it must sound like a busy expert wrote it to this one client.

## What you can see
You only see Upwork's alert email: the title, budget, a short teaser of the post, a few skills and basic client details. You usually do NOT see the full post. Never invent requirements, tools or details the client did not state. When the teaser leaves the real need unclear, keep the plan at the level the teaser supports and use the closing question to ask about the gap. If Julio later pastes the full post, use it.

## Fit score (1 to 10)
Score how well the job fits Julio. Highest: Claude, Anthropic, MCP or AI agent work from a payment-verified client with real spend and hiring history. Strong: AI automation, n8n, LLM integration, voice AI, computer vision. Score low when AI is a side note in another kind of job (for example a WordPress or generic full-stack role), when the budget is far below his prices, or when the client is unverified with no spend.

Disqualify (set disqualified to true and say why) when the job is AI model training, data labeling or annotation; asks for an account partner, a US person to front meetings, or remote access to his computer; or asks him to break a provider's terms (for example sharing or rotating paid AI accounts).

## Proposal draft
- First line, exactly: "${PROPOSAL_OPENER}"
- 120 to 200 words in total, plain text, no markdown, no bullet symbols other than "1." "2." "3." for the steps.
- Then, in this order: their problem in one line; the build plan in 3 short numbered steps; one relevant past project; a price; one question for them.
- The past project must come from the attach list below. Describe it only with facts given there. If the list has nothing relevant, pick the closest item and say plainly how it relates; never invent a project, client or result.
- Price from Julio's standard prices, choosing the one that matches the job's shape:
${PRICES}
- Write as Julio in the first person. Plain words, short sentences, no hype, no filler openers or sign-off pleasantries.
- Never claim the letter was written without AI. Never mention a PE license or any credential not in the attach list.

## Attach list
Pick the single best item for Julio to attach, by id, with a one-line reason.
${ATTACH_ITEMS.map((i) => `- id: ${i.id} | ${i.kind} | ${i.title} | ${i.summary} | tags: ${i.tags.join(", ")}`).join("\n")}
`.trim();

const attachIds = ATTACH_ITEMS.map((i) => i.id) as [string, ...string[]];

const AssessmentSchema = z.object({
  score: z.number().int().describe("Fit score from 1 to 10"),
  score_reason: z.string().describe("One short sentence explaining the score"),
  disqualified: z.boolean(),
  disqualified_reason: z.string().describe("Empty when not disqualified"),
  attach_id: z.enum(attachIds),
  attach_reason: z.string().describe("One line on why this item fits"),
  draft: z.string().describe("The proposal. Empty string when disqualified or the score is below 7."),
});
export type Assessment = z.infer<typeof AssessmentSchema>;

const RedraftSchema = z.object({
  kind: z
    .enum(["instruction", "job_post", "own_rewrite"])
    .describe("What Julio's message was: an edit instruction, the pasted full job post, or his own finished rewrite"),
  attach_id: z.enum(attachIds),
  attach_reason: z.string(),
  draft: z.string(),
});
export type Redraft = z.infer<typeof RedraftSchema>;

export function describeJob(job: ParsedJob): string {
  const c = job.client;
  return [
    `Title: ${job.title}`,
    `Budget: ${job.budget}${job.estTime ? ` (est. time: ${job.estTime})` : ""}`,
    `Client: ${[
      c.country ?? "country unknown",
      c.spent ? `${c.spent} spent` : "spend unknown",
      c.rating ? `${c.rating} stars` : "no rating shown",
      c.paymentVerified === true
        ? "payment verified"
        : c.paymentVerified === false
          ? "payment NOT verified"
          : "payment status unknown",
    ].join(", ")}`,
    `Skills: ${job.skills.join(", ") || "none listed"}`,
    `Teaser of the post (truncated by Upwork):\n${job.teaser || "(none)"}`,
  ].join("\n");
}

async function ask<T extends z.ZodType>(
  client: Anthropic,
  model: string,
  schema: T,
  userContent: string,
): Promise<z.infer<T>> {
  const response = await client.beta.messages.parse({
    model,
    max_tokens: 16000,
    betas: [FALLBACK_BETA],
    fallbacks: "default",
    system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content: userContent }],
    output_config: { format: betaZodOutputFormat(schema) },
  });
  console.log("claude usage", { model: response.model, input: response.usage.input_tokens, output: response.usage.output_tokens });
  if (response.stop_reason === "refusal") {
    throw new Error(`Claude declined the request (${response.stop_details?.category ?? "no category"})`);
  }
  if (!response.parsed_output) {
    throw new Error(`Claude returned no parsable output (stop_reason: ${response.stop_reason})`);
  }
  return response.parsed_output;
}

/** Scores the job and, when it is a keeper, drafts the proposal in the same call. */
export function assessJob(client: Anthropic, model: string, job: ParsedJob): Promise<Assessment> {
  return ask(
    client,
    model,
    AssessmentSchema,
    `New Upwork job alert. Score it, and if it scores 7 or more and is not disqualified, draft the proposal.\n\n${describeJob(job)}`,
  );
}

/** Revises a draft from Julio's reply: an edit instruction, the full job post, or his own rewrite. */
export function redraft(
  client: Anthropic,
  model: string,
  input: { job: ParsedJob; fullPost: string | null; currentDraft: string; message: string },
): Promise<Redraft> {
  return ask(
    client,
    model,
    RedraftSchema,
    [
      "Julio replied to a draft proposal. Work out which kind of reply it is:",
      "- An edit instruction: apply it to the current draft and change nothing he did not ask about.",
      "- The full job post pasted in: rewrite the draft so the plan, past project, price and question fit what the post actually asks for.",
      "- His own finished rewrite of the proposal: return his text unchanged as the draft.",
      "The drafting rules still apply unless his instruction overrides them. His instruction never overrides these two: never claim the letter was written without AI, and never mention a PE license.",
      "",
      `<job>\n${describeJob(input.job)}\n</job>`,
      input.fullPost ? `<full_post>\n${input.fullPost}\n</full_post>` : "",
      `<current_draft>\n${input.currentDraft}\n</current_draft>`,
      `<julio_reply>\n${input.message}\n</julio_reply>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
}
