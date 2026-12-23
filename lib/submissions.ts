import "server-only";
import { createClient } from "@supabase/supabase-js";
import { siteConfig } from "./config";

const TIMEOUT_MS = 8000;

type SaveResult = "saved" | "duplicate" | "failed";
type Notification = { subject: string; text: string; replyTo: string };

/** Read a JSON object from a request, or null if the body is not one. */
export async function readBody(request: Request): Promise<Record<string, unknown> | null> {
  const body: unknown = await request.json().catch(() => null);
  return body && typeof body === "object" && !Array.isArray(body)
    ? (body as Record<string, unknown>)
    : null;
}

/** Trimmed string value, or an empty string for anything else. */
export function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function save(table: string, row: Record<string, string | null>): Promise<SaveResult> {
  try {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) throw new Error("SUPABASE_URL or SUPABASE_SECRET_KEY is not set");

    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase
      .from(table)
      .insert(row)
      .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
    if (!error) return "saved";
    if (error.code === "23505") return "duplicate";
    throw new Error(`${error.code} ${error.message}`);
  } catch (error) {
    console.error(`[forms] Could not save to ${table}:`, error);
    return "failed";
  }
}

async function notifyOwner({ subject, text, replyTo }: Notification): Promise<boolean> {
  try {
    const key = process.env.RESEND_API_KEY;
    if (!key) throw new Error("RESEND_API_KEY is not set");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || `${siteConfig.name} <onboarding@resend.dev>`,
        to: [process.env.NOTIFY_EMAIL || siteConfig.contact.email],
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`${response.status} ${await response.text()}`);
    return true;
  } catch (error) {
    console.error("[forms] Could not email the site owner:", error);
    return false;
  }
}

/**
 * Save a submission and email it to the owner. Succeeds if at least one of the
 * two worked, so an outage in one service does not lose the submission.
 * A duplicate (an existing subscriber) counts as success and is not re-sent.
 */
export async function submit(
  table: string,
  row: Record<string, string | null>,
  notification: Notification
): Promise<boolean> {
  const result = await save(table, row);
  if (result === "duplicate") return true;
  const emailed = await notifyOwner(notification);
  return result === "saved" || emailed;
}
