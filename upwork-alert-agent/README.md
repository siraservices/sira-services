# Upwork fast job alert agent

Reads Upwork's own "New job alert" emails from Gmail every minute, screens and
scores each job, drafts a proposal with the DeepSeek API, and sends it to a Telegram bot
where you approve it, modify it or skip it. You then paste and submit on Upwork
yourself.

**It never touches Upwork.** It does not log in, scrape, call the Upwork API,
submit proposals, spend Connects or message clients. Its only inputs are emails
Upwork sends you; its only outputs are Telegram messages to you.

## How it works

```
pg_cron (every minute)
  -> poll-gmail function
       Gmail (read-only): new "New job alert" emails
       parse -> dedupe -> keyword + exclusion screen -> daily cap
       DeepSeek: fit score 1-10, draft, item to attach   (keeps 7 and up)
       Telegram: summary message, then the draft with [Approve] [Modify] [Skip]

Telegram -> telegram-webhook function
  Approve  final text as a tap-to-copy block, plus the job link
  Modify   reply with an instruction, the full job post, or your own version -> new draft
  Skip     logged, nothing more sent
  /pause, /resume, /status
```

Every email seen is logged in the `upwork_jobs` table with a status:
`alerted`, `approved`, `skipped`, `filtered`, `low_score`, `capped`, `stale`,
`duplicate` or `error`, and the reason.

## What the alert emails do and do not contain

The emails carry the title, link, budget, a one-to-two sentence teaser, a few
skills, and the client's country, spend, rating and payment status. They do
**not** carry the full post, the posted time (date only) or the Connects cost.
So:

- The first draft is written from the teaser. Tap **Modify** and paste the full
  post to get a draft written from the real requirements.
- The alert shows when the email arrived, not when the job was posted.
- Connects cost is shown as not available.

## Setup

Nothing here is live until you finish step 7 and send `/resume`.

1. **Supabase project.** Create one (or reuse one), then from this folder:
   ```bash
   supabase link --project-ref <your-project-ref>
   ```
   ```bash
   supabase db push
   ```
2. **Telegram bot.** In Telegram, message `@BotFather`, send `/newbot`, and copy
   the token. Free.
3. **Gmail read-only access.** In Google Cloud Console: create a project, enable
   the Gmail API, set the OAuth consent screen to External and **publish it to
   Production** (tokens for apps left in Testing expire after 7 days), and
   create an OAuth client of type Web application with redirect URI
   `https://developers.google.com/oauthplayground`. In the
   [OAuth Playground](https://developers.google.com/oauthplayground), open the
   gear menu, tick "Use your own OAuth credentials", authorize the scope
   `https://www.googleapis.com/auth/gmail.readonly` with the Gmail account that
   receives the alerts, and exchange the code for a refresh token.
4. **Secrets.** Pick two long random strings for `CRON_SECRET` and
   `TELEGRAM_WEBHOOK_SECRET`, then set everything from `.env.example`:
   ```bash
   supabase secrets set DEEPSEEK_API_KEY=... GOOGLE_CLIENT_ID=... GOOGLE_CLIENT_SECRET=... GOOGLE_REFRESH_TOKEN=... TELEGRAM_BOT_TOKEN=... TELEGRAM_WEBHOOK_SECRET=... CRON_SECRET=... DAILY_ALERT_CAP=12
   ```
5. **Deploy and connect the bot.**
   ```bash
   supabase functions deploy poll-gmail telegram-webhook
   ```
   ```bash
   curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
     -d "url=https://<your-project-ref>.supabase.co/functions/v1/telegram-webhook" \
     -d "secret_token=<TELEGRAM_WEBHOOK_SECRET>" \
     -d 'allowed_updates=["message","callback_query"]'
   ```
   Send `/start` to your bot. It replies with your chat ID. Save it:
   ```bash
   supabase secrets set TELEGRAM_CHAT_ID=<your chat id>
   ```
   The bot ignores every chat except this one.
6. **Schedule the poller.** In the Supabase SQL editor (enable the `pg_cron`
   and `pg_net` extensions first under Database, Extensions):
   ```sql
   select vault.create_secret('<CRON_SECRET>', 'upwork_cron_secret');

   select cron.schedule('upwork-alert-poll', '* * * * *', $$
     select net.http_post(
       url := 'https://<your-project-ref>.supabase.co/functions/v1/poll-gmail',
       headers := jsonb_build_object('x-cron-secret',
         (select decrypted_secret from vault.decrypted_secrets where name = 'upwork_cron_secret')),
       timeout_milliseconds := 55000
     );
   $$);
   ```
7. **Turn it on.** The agent starts paused. Send `/resume` to the bot.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DEEPSEEK_API_KEY` | yes | DeepSeek API key. The account needs a balance |
| `LLM_MODEL` | no | Defaults to `deepseek-v4-pro`. `deepseek-flash` is the cheaper, faster model |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` | yes | Read-only Gmail access |
| `TELEGRAM_BOT_TOKEN` | yes | Bot token from BotFather |
| `TELEGRAM_CHAT_ID` | yes | The only chat the bot talks to |
| `TELEGRAM_WEBHOOK_SECRET` | yes | Proves webhook calls come from Telegram |
| `CRON_SECRET` | yes | Proves poll calls come from your cron job |
| `DAILY_ALERT_CAP` | no | Alerts per day, default 12, resets at midnight ET |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM`, `SMS_PING_TO` | no | Optional one-line SMS ping per alert. Off unless all four are set |

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are supplied by Supabase.
Secrets live only in Supabase function secrets (or a local `.env`, which is
git-ignored).

## How to pause it

- **From your phone:** send `/pause` to the bot. `/resume` turns it back on.
  While paused it reads no email and sends nothing. `/status` shows the state
  and today's alert count.
- **Fully stop the schedule:** in the SQL editor, run
  `select cron.unschedule('upwork-alert-poll');`

Emails that arrive while paused are logged as `stale` on resume and never
alerted, as is anything older than 30 minutes when first seen.

## Changing settings

Edit `supabase/functions/_shared/profile.ts`, then redeploy both functions:

- `ATTACH_ITEMS`: your portfolio projects, certificates and past Upwork jobs.
  The model picks one to attach and may only cite projects from this list.
  **Fill this in with your real items before going live.**
- `PRICES`, `KEYWORDS`, `EXCLUSIONS`, `MIN_HOURLY_RATE`, `MIN_FIT_SCORE`,
  `MAX_EMAIL_AGE_MINUTES`, `PROPOSAL_OPENER`.

The drafting rules are in `supabase/functions/_shared/draft.ts`.

## Dry run and tests

```bash
npm install
```
```bash
npm test
```
```bash
npm run dry-run -- --no-llm
```
```bash
DEEPSEEK_API_KEY=... npm run dry-run
```

The dry run pushes the saved real alert emails in `fixtures/alerts.json`
through the live code path and prints the Telegram messages it would send. It
sends nothing and stores nothing.

## Monthly running cost (estimate)

| Item | Cost |
|---|---|
| DeepSeek API | Not measured yet. Each scored job or Modify is one call of roughly 1,500 input tokens plus the reply; expect 10 to 15 scored jobs and a handful of edits a day. The dry run prints token counts per call, so multiply by DeepSeek's current price list |
| Supabase | Free plan covers it (about 43,000 function calls a month) |
| Telegram, Gmail API | Free |
| Twilio SMS ping (optional) | About 1 cent per alert, plus your number's monthly fee |

Jobs dropped by the keyword screen, the exclusions or the daily cap never reach
the model and cost nothing.

## Known limits

- Telegram splits pasted text over 4,096 characters into several messages, and
  each part would trigger its own redraft. Paste very long posts in one
  trimmed piece.
- Upwork truncates long titles in the email; the alert shows the longest
  version available.
- The midnight ET reset can be off by an hour on the two days a year the
  clocks change.
