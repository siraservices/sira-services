-- Upwork alert agent: one row per alert email seen, plus a tiny key/value table.

create table if not exists public.upwork_jobs (
  job_id            text primary key,          -- Upwork job id, or "msg:<gmail id>" when an email could not be parsed
  gmail_message_id  text not null unique,
  title             text,
  job               jsonb,                     -- parsed alert (budget, client, teaser, skills, link)
  status            text not null,             -- filtered | stale | capped | low_score | alerted | approved | skipped | error
  status_reason     text,
  score             int,
  score_reason      text,
  attach_id         text,
  attach_reason     text,
  draft             text,
  full_post         text,                      -- pasted by Julio through the bot, if ever
  awaiting_edit     boolean not null default false,
  draft_message_id  bigint,                    -- Telegram message that currently carries the buttons
  email_received_at timestamptz,
  first_seen_at     timestamptz not null default now(),
  alerted_at        timestamptz,
  updated_at        timestamptz not null default now()
);

create index if not exists upwork_jobs_alerted_at_idx on public.upwork_jobs (alerted_at desc);

create table if not exists public.upwork_agent_state (
  key   text primary key,
  value jsonb not null
);

insert into public.upwork_agent_state (key, value)
values ('paused', 'true'::jsonb)               -- starts paused: nothing is sent until you /resume
on conflict (key) do nothing;

-- Only the functions (service role) touch these tables.
alter table public.upwork_jobs enable row level security;
alter table public.upwork_agent_state enable row level security;

-- Two shared secrets, generated inside the database so they never appear in
-- chat, code or a dashboard: one proves a poll request came from pg_cron, the
-- other proves a webhook request came from Telegram.
do $$
begin
  if not exists (select 1 from vault.secrets where name = 'upwork_cron_secret') then
    perform vault.create_secret(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'upwork_cron_secret');
  end if;
  if not exists (select 1 from vault.secrets where name = 'upwork_webhook_secret') then
    perform vault.create_secret(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'upwork_webhook_secret');
  end if;
end $$;

-- Lets the functions (service role only) read those two secrets.
create or replace function public.upwork_secret(secret_name text)
returns text
language sql
security definer
set search_path = ''
as $$
  select decrypted_secret from vault.decrypted_secrets
  where name = secret_name and name in ('upwork_cron_secret', 'upwork_webhook_secret')
$$;

revoke all on function public.upwork_secret(text) from public, anon, authenticated;
grant execute on function public.upwork_secret(text) to service_role;
