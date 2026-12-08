import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { ParsedJob } from "./parse.ts";

export interface JobRow {
  job_id: string;
  gmail_message_id: string;
  title: string | null;
  job: ParsedJob | null;
  status: string;
  status_reason: string | null;
  score: number | null;
  score_reason: string | null;
  attach_id: string | null;
  attach_reason: string | null;
  draft: string | null;
  full_post: string | null;
  awaiting_edit: boolean;
  draft_message_id: number | null;
  email_received_at: string | null;
  alerted_at: string | null;
}

/** Midnight Eastern Time for the day containing `now`. */
export function startOfDayET(now = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hourCycle: "h23",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(now);
  const n = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const elapsedMs = (n("hour") * 3600 + n("minute") * 60 + n("second")) * 1000 + now.getMilliseconds();
  return new Date(now.getTime() - elapsedMs);
}

export class Store {
  private db: SupabaseClient;
  constructor(url: string, serviceRoleKey: string) {
    this.db = createClient(url, serviceRoleKey, { auth: { persistSession: false } });
  }

  /** Reads one of the two shared secrets kept in Supabase Vault. */
  async secret(name: "upwork_cron_secret" | "upwork_webhook_secret"): Promise<string> {
    const { data, error } = await this.db.rpc("upwork_secret", { secret_name: name });
    if (error || !data) throw new Error(`Could not read ${name} from the vault`);
    return data as string;
  }

  /** Saved prices and attach list, or null when none has been saved. */
  async profile(): Promise<unknown> {
    const { data, error } = await this.db.from("upwork_agent_state").select("value").eq("key", "profile").maybeSingle();
    if (error) throw error;
    return data?.value ?? null;
  }

  async isPaused(): Promise<boolean> {
    const { data, error } = await this.db.from("upwork_agent_state").select("value").eq("key", "paused").maybeSingle();
    if (error) throw error;
    return data?.value === true;
  }

  async setPaused(paused: boolean) {
    const { error } = await this.db.from("upwork_agent_state").upsert({ key: "paused", value: paused });
    if (error) throw error;
  }

  /** Which of these Gmail message ids have we already recorded? */
  async seenMessageIds(ids: string[]): Promise<Set<string>> {
    if (!ids.length) return new Set();
    const { data, error } = await this.db.from("upwork_jobs").select("gmail_message_id").in("gmail_message_id", ids);
    if (error) throw error;
    return new Set((data ?? []).map((r) => r.gmail_message_id as string));
  }

  /** Returns false when the job id was already recorded (same job alerted twice by Upwork). */
  async insert(row: Partial<JobRow> & { job_id: string; gmail_message_id: string; status: string }): Promise<boolean> {
    const { error } = await this.db.from("upwork_jobs").insert(row);
    if (!error) return true;
    if (error.code === "23505") return false;
    throw error;
  }

  async update(jobId: string, patch: Partial<JobRow>) {
    const { error } = await this.db
      .from("upwork_jobs")
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("job_id", jobId);
    if (error) throw error;
  }

  async get(jobId: string): Promise<JobRow | null> {
    const { data, error } = await this.db.from("upwork_jobs").select("*").eq("job_id", jobId).maybeSingle();
    if (error) throw error;
    return data as JobRow | null;
  }

  async alertsToday(): Promise<number> {
    const { count, error } = await this.db
      .from("upwork_jobs")
      .select("job_id", { count: "exact", head: true })
      .gte("alerted_at", startOfDayET().toISOString());
    if (error) throw error;
    return count ?? 0;
  }

  /** The job a free-text reply applies to: the replied-to draft, else the one waiting on Modify, else the newest open alert. */
  async findEditTarget(replyToMessageId?: number): Promise<JobRow | null> {
    const open = () => this.db.from("upwork_jobs").select("*").eq("status", "alerted");
    if (replyToMessageId) {
      const { data } = await open().eq("draft_message_id", replyToMessageId).maybeSingle();
      if (data) return data as JobRow;
    }
    const { data: waiting } = await open().eq("awaiting_edit", true).order("updated_at", { ascending: false }).limit(1);
    if (waiting?.length) return waiting[0] as JobRow;
    const { data: latest } = await open().order("alerted_at", { ascending: false }).limit(1);
    return (latest?.[0] as JobRow) ?? null;
  }

  async setAwaitingEdit(jobId: string) {
    await this.db.from("upwork_jobs").update({ awaiting_edit: false }).eq("awaiting_edit", true);
    await this.update(jobId, { awaiting_edit: true });
  }
}
