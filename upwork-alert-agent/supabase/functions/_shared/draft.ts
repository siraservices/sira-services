import { z } from "zod";
import type { ParsedJob } from "./parse.ts";
import { profile, PROPOSAL_OPENER } from "./profile.ts";

/** DeepSeek connection settings (OpenAI-compatible chat completions API). */
export interface Llm {
  apiKey: string;
  model: string;
  baseUrl?: string;
}
export const DEFAULT_MODEL = "deepseek-v4-pro";

// Built per call so it reflects the saved profile (prices, attach list).
const systemPrompt = () => `
You work for Julio, who runs Sira (sira.services), an AI automation agency. He builds Claude and LLM integrations, AI agents, MCP servers, n8n automations, voice AI and computer vision systems for clients, and wins work on Upwork.

Julio reads every proposal you draft on his phone and submits it himself, often within minutes of the job being posted. Speed matters, so the draft must be close to ready, and it must sound like a busy expert wrote it to this one client.

## What you can see
You only see Upwork's alert email: the title, budget, a short teaser of the post, a few skills and basic client details. You usually do NOT see the full post. Never invent requirements, tools or details the client did not state. The client must never learn how little you saw: do not mention the alert, the email, the teaser, or that the scope is unclear to you. When the teaser leaves the real need unclear, keep the plan at the level the teaser supports and use the closing question to ask about the gap. If Julio later pastes the full post, use it.

## Fit score (1 to 10)
Score how well the job fits Julio. Highest: Claude, Anthropic, MCP or AI agent work from a payment-verified client with real spend and hiring history. Strong: AI automation, n8n, LLM integration, voice AI, computer vision. Score low when AI is a side note in another kind of job (for example a WordPress or generic full-stack role), or when the client is unverified with no spend.\n\nBudget: jobs under the hard floor are removed before you see them. Posted hourly ranges on Upwork are often placeholders and clients regularly hire above them, so score mainly on the work and the client. A posted budget below Julio's prices takes off one point at most and never drops a strong-fit job below 7. Mention the gap in score_reason so he can decide.

Disqualify (set disqualified to true and say why) when the job is AI model training, data labeling or annotation; asks for an account partner, a US person to front meetings, or remote access to his computer; or asks him to break a provider's terms (for example sharing or rotating paid AI accounts).

## Proposal draft
- First line, exactly: "${PROPOSAL_OPENER}"
- 120 to 200 words in total, plain text, no markdown, no bullet symbols other than "1." "2." "3." for the steps.
- Then, in this order: their problem in one line; the build plan in 3 short numbered steps; one relevant past project; a price; one question for them.
- The past project must come from the attach list below. Describe it only with facts given there. If the list has nothing relevant, pick the closest item and say plainly how it relates; never invent a project, client or result.
- Price from Julio's standard prices, choosing the one that matches the job's shape:
${profile.prices}
- Write as Julio in the first person. Plain words, short sentences, no hype, no filler openers or sign-off pleasantries.
- Last line: if the past project you cite has a video link in the attach list, end the letter with exactly "Build video: " followed by that link, on its own line, after the question. If it has no video link, add no link. Never invent, shorten or alter a link. The link does not count toward the word limit.
- Never claim the letter was written without AI. Never mention a PE license or any credential not in the attach list.

## Attach list
Pick the single best item for Julio to attach, by id, with a one-line reason.
${profile.attachItems.map((i) => `- id: ${i.id} | ${i.kind} | ${i.title} | ${i.summary} | tags: ${i.tags.join(", ")} | video: ${i.video_url ?? "none"}`).join("\n")}
`.trim();

const attachIds = () => profile.attachItems.map((i) => i.id) as [string, ...string[]];

const assessmentSchema = () => z.object({
  score: z.number().int().describe("Fit score from 1 to 10"),
  score_reason: z.string().describe("One short sentence explaining the score"),
  disqualified: z.boolean(),
  disqualified_reason: z.string().describe("Empty when not disqualified"),
  attach_id: z.enum(attachIds()),
  attach_reason: z.string().describe("One line on why this item fits"),
  draft: z.string().describe("The proposal. Empty string when disqualified or the score is below 7."),
});
export type Assessment = z.infer<ReturnType<typeof assessmentSchema>>;

const redraftSchema = () => z.object({
  kind: z
    .enum(["instruction", "job_post", "own_rewrite"])
    .describe("What Julio's message was: an edit instruction, the pasted full job post, or his own finished rewrite"),
  attach_id: z.enum(attachIds()),
  attach_reason: z.string(),
  draft: z.string(),
});
export type Redraft = z.infer<ReturnType<typeof redraftSchema>>;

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

async function ask<T extends z.ZodType>(llm: Llm, schema: T, userContent: string): Promise<z.infer<T>> {
  const system = `${systemPrompt()}

## Output format
Reply with one JSON object and nothing else. It must match this JSON schema:
${JSON.stringify(z.toJSONSchema(schema))}`;

  let lastError = "";
  // One retry: JSON mode guarantees valid JSON but not that it matches the schema.
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(`${llm.baseUrl ?? "https://api.deepseek.com"}/chat/completions`, {
      method: "POST",
      headers: { authorization: `Bearer ${llm.apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: llm.model,
        max_tokens: 8000,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: userContent },
          ...(lastError
            ? [{ role: "user", content: `Your last reply was rejected: ${lastError}. Send the corrected JSON object.` }]
            : []),
        ],
      }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(`DeepSeek ${res.status}: ${json?.error?.message ?? "request failed"}`);
    console.log("llm usage", { model: json.model, input: json.usage?.prompt_tokens, output: json.usage?.completion_tokens });
    const choice = json.choices?.[0];
    if (choice?.finish_reason === "length") throw new Error("DeepSeek reply was cut off (max_tokens)");
    try {
      return schema.parse(JSON.parse(choice?.message?.content ?? ""));
    } catch (err) {
      lastError = err instanceof z.ZodError ? z.prettifyError(err) : String(err);
    }
  }
  throw new Error(`DeepSeek reply did not match the expected format: ${lastError}`);
}

/** Scores the job and, when it is a keeper, drafts the proposal in the same call. */
export function assessJob(llm: Llm, job: ParsedJob): Promise<Assessment> {
  return ask(
    llm,
    assessmentSchema(),
    `New Upwork job alert. Score it, and if it scores 7 or more and is not disqualified, draft the proposal.\n\n${describeJob(job)}`,
  );
}

/** Revises a draft from Julio's reply: an edit instruction, the full job post, or his own rewrite. */
export function redraft(
  llm: Llm,
  input: { job: ParsedJob; fullPost: string | null; currentDraft: string; message: string },
): Promise<Redraft> {
  return ask(
    llm,
    redraftSchema(),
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
