// Minimal Telegram Bot API client.

export class Telegram {
  constructor(private token: string, private chatId: string) {}

  private async call<T = unknown>(method: string, body: Record<string, unknown>): Promise<T> {
    const res = await fetch(`https://api.telegram.org/bot${this.token}/${method}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!json.ok) throw new Error(`Telegram ${method} failed: ${json.description ?? res.status}`);
    return json.result as T;
  }

  /** Returns the Telegram message id. */
  async send(
    text: string,
    opts: { html?: boolean; reply_markup?: unknown; reply_to?: number } = {},
  ): Promise<number> {
    const msg = await this.call<{ message_id: number }>("sendMessage", {
      chat_id: this.chatId,
      text,
      ...(opts.html ? { parse_mode: "HTML" } : {}),
      ...(opts.reply_markup ? { reply_markup: opts.reply_markup } : {}),
      ...(opts.reply_to ? { reply_parameters: { message_id: opts.reply_to, allow_sending_without_reply: true } } : {}),
      link_preview_options: { is_disabled: true },
    });
    return msg.message_id;
  }

  typing() {
    return this.call("sendChatAction", { chat_id: this.chatId, action: "typing" }).catch(() => {});
  }

  answerCallback(id: string, text?: string) {
    return this.call("answerCallbackQuery", { callback_query_id: id, ...(text ? { text } : {}) }).catch(() => {});
  }

  clearButtons(messageId: number) {
    return this.call("editMessageReplyMarkup", {
      chat_id: this.chatId,
      message_id: messageId,
      reply_markup: { inline_keyboard: [] },
    }).catch(() => {});
  }
}

/** Optional one-line SMS ping through Twilio. No-op unless all four values are set. */
export async function smsPing(
  cfg: { sid?: string; token?: string; from?: string; to?: string },
  text: string,
): Promise<void> {
  if (!cfg.sid || !cfg.token || !cfg.from || !cfg.to) return;
  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${cfg.sid}/Messages.json`, {
    method: "POST",
    headers: {
      authorization: "Basic " + btoa(`${cfg.sid}:${cfg.token}`),
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ From: cfg.from, To: cfg.to, Body: text.slice(0, 150) }),
  });
  if (!res.ok) console.error("Twilio SMS failed", res.status, await res.text());
}
