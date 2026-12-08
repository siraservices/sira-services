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
  -> upwork-poll-gmail function
       Gmail (read-only): new "New job alert" emails
       parse -> dedupe -> keyword + exclusion screen -> daily cap
       DeepSeek: fit score 1-10, draft, item to attach   (keeps 7 and up)
       Telegram: summary message, then the draft with [Approve] [Modify] [Skip]

Telegram -> upwork-telegram-webhook function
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
4. **Secrets.** Set these as function secrets (dashboard: Edge Functions,
   Secrets, or the CLI):
   ```bash
   supabase secrets set DEEPSEEK_API_KEY=... GOOGLE_CLIENT_ID=... GOOGLE_CLIENT_SECRET=... GOOGLE_REFRESH_TOKEN=... TELEGRAM_BOT_TOKEN=... DAILY_ALERT_CAP=12
   ```
   The two shared secrets that guard the functions (`upwork_cron_secret`,
   `upwork_webhook_secret`) are generated inside Supabase Vault by the
   migration. You never see or set them.
5. **Deploy and schedule.**
   ```bash
   supabase functions deploy upwork-poll-gmail upwork-telegram-webhook
   ```
   Then in the Supabase SQL editor (`pg_cron` and `pg_net` must be enabled
   under Database, Extensions):
   ```sql
   select cron.schedule('upwork-poll-gmail', '* * * * *', $$
     select net.http_post(
       url := 'https://<your-project-ref>.supabase.co/functions/v1/upwork-poll-gmail',
       headers := jsonb_build_object('content-type', 'application/json', 'x-cron-secret',
         (select decrypted_secret from vault.decrypted_secrets where name = 'upwork_cron_secret')),
       body := '{}'::jsonb,
       timeout_milliseconds := 55000
     );
   $$);
   ```
6. **Connect the bot.** Run once in the SQL editor. It tells Telegram where to
   send updates, using the webhook secret from the vault:
   ```sql
   select net.http_post(
     url := 'https://<your-project-ref>.supabase.co/functions/v1/upwork-poll-gmail?setup=telegram',
     headers := jsonb_build_object('content-type', 'application/json', 'x-cron-secret',
       (select decrypted_secret from vault.decrypted_secrets where name = 'upwork_cron_secret')),
     body := '{}'::jsonb
   );
   ```
   Send `/start` to your bot. It replies with your chat ID. Save it as the
   function secret `TELEGRAM_CHAT_ID`. The bot ignores every chat except this
   one.
7. **Turn it on.** The agent starts paused. Send `/resume` to the bot.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DEEPSEEK_API_KEY` | yes | DeepSeek API key. The account needs a balance |
| `LLM_MODEL` | no | Defaults to `deepseek-v4-pro`. `deepseek-flash` is the cheaper, faster model |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN` | yes | Read-only Gmail access |
| `TELEGRAM_BOT_TOKEN` | yes | Bot token from BotFather |
| `TELEGRAM_CHAT_ID` | yes | The only chat the bot talks to |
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
  `select cron.unschedule('upwork-poll-gmail');`

Emails that arrive while paused are logged as `stale` on resume and never
alerted, as is anything older than 30 minutes when first seen.

## Changing settings

**Prices and the attach list: no redeploy.** They are read on every run from
the `profile` row of the `upwork_agent_state` table. Edit the row in the
Supabase table editor, or in the SQL editor:

```sql
update public.upwork_agent_state
set value = jsonb_set(value, '{prices}', to_jsonb(E'- Ad hoc / hourly work: $32.50/hr\n- One workflow: $1,500 fixed'::text))
where key = 'profile';
```

`attach_items` is a list of your portfolio projects, certificates and past
Upwork jobs. Each has `id`, `kind` (`portfolio`, `certificate` or `past_job`),
`title`, `summary`, `tags` and an optional `video_url`. The model picks one to
attach and may only cite projects from this list. When the cited project has a
`video_url`, the letter ends with `Build video: <link>`. With no saved row, the
defaults in `supabase/functions/_shared/profile.ts` apply.

**Everything else: edit and redeploy both functions.** `KEYWORDS`,
`EXCLUSIONS`, `MIN_HOURLY_RATE`, `MIN_FIT_SCORE`, `MAX_EMAIL_AGE_MINUTES` and
`PROPOSAL_OPENER` are in `supabase/functions/_shared/profile.ts`. The drafting
rules are in `supabase/functions/_shared/draft.ts`.

`upwork-check` is a read-only health check: it confirms each secret is set and
that Gmail, DeepSeek and Telegram accept it. It sends and stores nothing.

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
| DeepSeek API | Measured in the dry run on `deepseek-v4-pro`: 13 calls cost $0.03, about a quarter of a cent each. At 10 to 15 scored jobs and a handful of edits a day that is roughly $1 to $2 a month |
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
