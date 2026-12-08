// Parses the plain-text body of an Upwork "New job alert" email.

export interface ParsedJob {
  jobId: string;
  link: string;
  title: string;
  budgetType: "hourly" | "fixed" | "unknown";
  /** Human-readable budget, e.g. "Hourly $20-$40" or "Fixed $3,000". */
  budget: string;
  hourlyMin: number | null;
  hourlyMax: number | null;
  fixedAmount: number | null;
  estTime: string | null;
  /** Upwork only gives a date here, e.g. "Tue, Dec 08". */
  postedLabel: string | null;
  teaser: string;
  skills: string[];
  client: {
    paymentVerified: boolean | null;
    rating: number | null;
    spent: string | null;
    country: string | null;
  };
}

const JOB_URL = /https:\/\/www\.upwork\.com\/jobs\/~(\w+)/;
const money = (s: string) => Number(s.replace(/[$,]/g, ""));
const tidyMoney = (n: number) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });

export function parseAlertEmail(body: string, subject = ""): ParsedJob | null {
  const text = body.replace(/\r\n/g, "\n");
  const id = text.match(JOB_URL)?.[1];
  if (!id) return null;

  const meta = text.match(/^[ \t]*(Hourly|Fixed)[^\n:·]*(?::[ \t]*([^\n]*))?$/m);
  const metaParts = (meta?.[2] ?? "").split("·").map((p) => p.trim()).filter(Boolean);
  const budgetType = meta ? (meta[1].toLowerCase() as "hourly" | "fixed") : "unknown";
  const amounts = (metaParts.find((p) => p.includes("$")) ?? "").match(/\$[\d,]+(?:\.\d+)?/g) ?? [];
  const nums = amounts.map(money);

  let budget = "Not stated";
  let hourlyMin: number | null = null;
  let hourlyMax: number | null = null;
  let fixedAmount: number | null = null;
  if (budgetType === "hourly") {
    hourlyMin = nums[0] ?? null;
    hourlyMax = nums[1] ?? nums[0] ?? null;
    budget = nums.length
      ? `Hourly ${nums.map(tidyMoney).join("-")}`
      : "Hourly (rate not stated)";
  } else if (budgetType === "fixed") {
    fixedAmount = nums[0] ?? null;
    budget = nums.length ? `Fixed ${tidyMoney(nums[0])}` : "Fixed (amount not stated)";
  }

  // Teaser: everything between the budget line and the "more:" link.
  let teaser = "";
  if (meta && meta.index !== undefined) {
    const after = text.slice(meta.index + meta[0].length);
    const end = after.search(/more: https:\/\/www\.upwork\.com/);
    teaser = (end >= 0 ? after.slice(0, end) : after.split("\nSkills:")[0])
      .replace(/(\.\.\.|…)\s*$/, "")
      .trim();
  }

  const skills: string[] = [];
  const lines = text.split("\n");
  for (let i = lines.findIndex((l) => l.trim() === "Skills:") + 1; i > 0 && i < lines.length; i++) {
    const name = lines[i].match(/^(.+?): https?:\/\//)?.[1]?.trim();
    if (!name) break;
    skills.push(name);
  }

  const clientLine =
    lines.find((l) => /payment (un)?verified/i.test(l)) ??
    lines.find((l) => /\bspent\b/i.test(l) && l.includes("·")) ??
    "";
  const clientParts = clientLine.split("·").map((p) => p.trim()).filter(Boolean);
  const isKnown = (p: string) => /payment|stars?\b|spent\b/i.test(p);
  const country = clientParts.filter((p) => !isKnown(p)).pop() ?? null;

  return {
    jobId: id,
    link: `https://www.upwork.com/jobs/~${id}`,
    title: pickTitle(text, subject, teaser),
    budgetType,
    budget,
    hourlyMin,
    hourlyMax,
    fixedAmount,
    estTime: metaParts.find((p) => /^est\. time/i.test(p))?.replace(/^est\. time:\s*/i, "") ?? null,
    postedLabel: metaParts.find((p) => /^posted/i.test(p))?.replace(/^posted\s*/i, "") ?? null,
    teaser,
    skills,
    client: {
      paymentVerified: /payment verified/i.test(clientLine)
        ? true
        : /payment unverified/i.test(clientLine)
          ? false
          : null,
      rating: Number(clientLine.match(/([\d.]+) stars?/i)?.[1]) || null,
      spent: clientLine.match(/(\$[\d.,]+[KMB]?\+?) spent/i)?.[1] ?? null,
      country,
    },
  };
}

/** Upwork truncates the title in both the subject and the body; take the longest version we can see. */
function pickTitle(text: string, subject: string, teaser: string): string {
  const strip = (s: string) => s.replace(/(\.\.\.|…)\s*$/, "").trim();
  const fromBody = strip(
    text.match(/^(.+?): https:\/\/www\.upwork\.com\/jobs\/~\w+\?link=title/m)?.[1] ?? "",
  );
  const fromSubject = strip(subject.replace(/^new job alert:\s*/i, ""));
  let best = fromSubject.length > fromBody.length ? fromSubject : fromBody;
  // Posts often repeat the full title as their first line.
  const firstLine = teaser.split("\n")[0]?.replace(/^#+\s*/, "").trim() ?? "";
  if (best && firstLine.length > best.length && firstLine.startsWith(best)) best = firstLine;
  return best || "Untitled job";
}
