// Read-only Gmail access (scope: gmail.readonly) using a stored refresh token.

export interface AlertEmail {
  id: string;
  subject: string;
  body: string;
  receivedAt: Date;
}

const API = "https://gmail.googleapis.com/gmail/v1/users/me";
export const ALERT_QUERY = 'from:donotreply@upwork.com subject:"New job alert" newer_than:1d';

export class Gmail {
  private accessToken: string | null = null;
  constructor(private cfg: { clientId: string; clientSecret: string; refreshToken: string }) {}

  private async token(): Promise<string> {
    if (this.accessToken) return this.accessToken;
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: this.cfg.clientId,
        client_secret: this.cfg.clientSecret,
        refresh_token: this.cfg.refreshToken,
        grant_type: "refresh_token",
      }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(`Gmail token refresh failed: ${json.error_description ?? json.error ?? res.status}`);
    this.accessToken = json.access_token as string;
    return this.accessToken;
  }

  private async get(path: string) {
    const res = await fetch(`${API}${path}`, { headers: { authorization: `Bearer ${await this.token()}` } });
    if (!res.ok) throw new Error(`Gmail GET ${path.split("?")[0]} failed: ${res.status}`);
    return res.json();
  }

  /** Newest first. */
  async listAlertIds(max = 30): Promise<string[]> {
    const json = await this.get(`/messages?maxResults=${max}&q=${encodeURIComponent(ALERT_QUERY)}`);
    return (json.messages ?? []).map((m: { id: string }) => m.id);
  }

  async getAlert(id: string): Promise<AlertEmail> {
    const msg = await this.get(`/messages/${id}?format=full`);
    const headers: { name: string; value: string }[] = msg.payload?.headers ?? [];
    return {
      id,
      subject: headers.find((h) => h.name.toLowerCase() === "subject")?.value ?? "",
      body: extractBody(msg.payload),
      receivedAt: new Date(Number(msg.internalDate)),
    };
  }
}

interface Part {
  mimeType?: string;
  body?: { data?: string };
  parts?: Part[];
}

function decode(data: string): string {
  const bin = atob(data.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

function findPart(part: Part | undefined, mime: string): string | null {
  if (!part) return null;
  if (part.mimeType === mime && part.body?.data) return decode(part.body.data);
  for (const p of part.parts ?? []) {
    const hit = findPart(p, mime);
    if (hit) return hit;
  }
  return null;
}

/** Prefers the text/plain part; falls back to a rough text version of the HTML. */
export function extractBody(payload: Part | undefined): string {
  const plain = findPart(payload, "text/plain");
  if (plain) return plain;
  const html = findPart(payload, "text/html") ?? "";
  return html
    .replace(/<(style|script)[\s\S]*?<\/\1>/gi, "")
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, "$2: $1")
    .replace(/<\/(p|div|tr|h\d|li)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&middot;|&#183;/g, "·")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n");
}
