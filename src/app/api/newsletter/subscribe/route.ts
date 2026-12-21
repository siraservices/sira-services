import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

// Newsletter opt-in. Adds the person to the Mailchimp audience (or updates
// them if they are already there) and tags them "newsletter", which is the
// segment The Sira Signal is sent to.
//
// Env (Vercel): MAILCHIMP_API_KEY = a Mailchimp API key (it ends in the data
// center, e.g. "-us21"); MAILCHIMP_AUDIENCE_ID = the audience (list) id.

export const runtime = "nodejs";

const NEWSLETTER_TAG = "newsletter";

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  firstName: z.string().trim().max(80).optional().default(""),
  // Honeypot: bots fill every field; people never see this one.
  company: z.string().optional().default(""),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }
  const { email, firstName, company } = parsed.data;

  // Quietly accept bot submissions without storing them.
  if (company) return NextResponse.json({ ok: true });

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const dataCenter = apiKey?.split("-").pop();
  if (!apiKey || !audienceId || !dataCenter || dataCenter === apiKey) {
    console.error("newsletter subscribe: MAILCHIMP_API_KEY or MAILCHIMP_AUDIENCE_ID is not set");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const memberUrl = `https://${dataCenter}.api.mailchimp.com/3.0/lists/${audienceId}/members/${createHash("md5").update(email).digest("hex")}`;
  const headers = {
    Authorization: `Basic ${Buffer.from(`sira:${apiKey}`).toString("base64")}`,
    "Content-Type": "application/json",
  };

  try {
    // Add or update the member. status_if_new only applies to new members, so
    // someone who unsubscribed earlier is never re-subscribed without consent.
    const upsert = await fetch(memberUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        email_address: email,
        status_if_new: "subscribed",
        ...(firstName ? { merge_fields: { FNAME: firstName } } : {}),
      }),
    });
    if (!upsert.ok) throw new Error(`member upsert ${upsert.status}`);

    // Tag them so the newsletter can target signups from this form.
    const tag = await fetch(`${memberUrl}/tags`, {
      method: "POST",
      headers,
      body: JSON.stringify({ tags: [{ name: NEWSLETTER_TAG, status: "active" }] }),
    });
    if (!tag.ok) throw new Error(`tag ${tag.status}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("newsletter subscribe failed:", err);
    return NextResponse.json({ error: "subscribe_failed" }, { status: 502 });
  }
}
