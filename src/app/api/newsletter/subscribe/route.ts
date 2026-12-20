import { NextResponse } from "next/server";
import { z } from "zod";

// Newsletter opt-in. Adds (or updates) the person as a GoHighLevel contact and
// tags them "newsletter", which is the list The Sira Signal is sent to.
//
// Env (Vercel): GHL_API_TOKEN = a GoHighLevel Private Integration token with
// contacts.write scope; GHL_LOCATION_ID = the Sira sub-account id.

export const runtime = "nodejs";

const GHL_BASE = "https://services.leadconnectorhq.com";
const GHL_VERSION = "2021-07-28";
const NEWSLETTER_TAG = "newsletter";

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  firstName: z.string().trim().max(80).optional().default(""),
  // Honeypot: bots fill every field; people never see this one.
  company: z.string().optional().default(""),
});

function ghlHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Version: GHL_VERSION,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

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

  const token = process.env.GHL_API_TOKEN;
  const locationId = process.env.GHL_LOCATION_ID;
  if (!token || !locationId) {
    console.error("newsletter subscribe: GHL_API_TOKEN or GHL_LOCATION_ID is not set");
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    // Upsert without tags so an existing contact keeps its current tags...
    const upsert = await fetch(`${GHL_BASE}/contacts/upsert`, {
      method: "POST",
      headers: ghlHeaders(token),
      body: JSON.stringify({
        locationId,
        email,
        ...(firstName ? { firstName } : {}),
        source: "sira.services newsletter signup",
      }),
    });
    if (!upsert.ok) throw new Error(`upsert ${upsert.status}`);
    const data = (await upsert.json()) as { contact?: { id?: string } };
    const contactId = data.contact?.id;
    if (!contactId) throw new Error("upsert returned no contact id");

    // ...then add the newsletter tag on top of them.
    const tag = await fetch(`${GHL_BASE}/contacts/${contactId}/tags`, {
      method: "POST",
      headers: ghlHeaders(token),
      body: JSON.stringify({ tags: [NEWSLETTER_TAG] }),
    });
    if (!tag.ok) throw new Error(`tag ${tag.status}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("newsletter subscribe failed:", err);
    return NextResponse.json({ error: "subscribe_failed" }, { status: 502 });
  }
}
