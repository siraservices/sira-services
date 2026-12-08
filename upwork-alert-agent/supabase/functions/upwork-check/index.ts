// Read-only health check. Confirms each secret is set and each service accepts
// it. Sends no messages, drafts nothing and stores nothing.
const env = (k: string) => Deno.env.get(k) ?? "";

async function vaultSecret(name: string): Promise<string> {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/rpc/upwork_secret`, {
    method: "POST",
    headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ secret_name: name }),
  });
  return res.ok ? await res.json() : "";
}

async function attempt(fn: () => Promise<string>): Promise<string> {
  try {
    return await fn();
  } catch (err) {
    return `FAILED: ${err instanceof Error ? err.message : String(err)}`;
  }
}

Deno.serve(async (req) => {
  const secret = await vaultSecret("upwork_cron_secret");
  if (!secret || req.headers.get("x-cron-secret") !== secret) {
    return new Response("forbidden", { status: 403 });
  }

  const names = [
    "DEEPSEEK_API_KEY", "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET",
    "GOOGLE_REFRESH_TOKEN", "TELEGRAM_BOT_TOKEN", "TELEGRAM_CHAT_ID",
  ];
  const missing = names.filter((n) => !env(n));

  const gmail = await attempt(async () => {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: env("GOOGLE_CLIENT_ID"),
        client_secret: env("GOOGLE_CLIENT_SECRET"),
        refresh_token: env("GOOGLE_REFRESH_TOKEN"),
        grant_type: "refresh_token",
      }),
    });
    const token = await tokenRes.json();
    if (!tokenRes.ok) throw new Error(`token: ${token.error} ${token.error_description ?? ""}`);
    const q = 'from:donotreply@upwork.com subject:"New job alert" newer_than:1d';
    const listRes = await fetch(
      `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=50&q=${encodeURIComponent(q)}`,
      { headers: { authorization: `Bearer ${token.access_token}` } },
    );
    const list = await listRes.json();
    if (!listRes.ok) throw new Error(`list: ${list.error?.message ?? listRes.status}`);
    return `ok, scope ${token.scope}, ${list.messages?.length ?? 0} alert emails in the last day`;
  });

  const deepseek = await attempt(async () => {
    const res = await fetch("https://api.deepseek.com/user/balance", {
      headers: { authorization: `Bearer ${env("DEEPSEEK_API_KEY")}` },
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json?.error?.message ?? String(res.status));
    return `ok, available ${json.is_available}, balance ${json.balance_infos?.[0]?.total_balance ?? "?"} ${json.balance_infos?.[0]?.currency ?? ""}`;
  });

  const telegram = await attempt(async () => {
    const base = `https://api.telegram.org/bot${env("TELEGRAM_BOT_TOKEN")}`;
    const hook = await (await fetch(`${base}/getWebhookInfo`)).json();
    if (!hook.ok) throw new Error(hook.description);
    const chat = await (await fetch(`${base}/getChat?chat_id=${encodeURIComponent(env("TELEGRAM_CHAT_ID"))}`)).json();
    return `webhook ${hook.result.url ? "set" : "NOT set"}, pending ${hook.result.pending_update_count}, last error ${hook.result.last_error_message ?? "none"}, chat ${chat.ok ? `ok (${chat.result.type})` : `FAILED: ${chat.description}`}`;
  });

  return Response.json({ missing, gmail, deepseek, telegram });
});
