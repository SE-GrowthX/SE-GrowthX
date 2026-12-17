import { createHash } from "node:crypto";
import { createServiceRoleClient } from "@/lib/supabase/server";

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const RETENTION_MS = 24 * 60 * 60 * 1000;

export async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !token) return false;

  const response = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  if (!response.ok) return false;

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

export function hashClientIp(ip: string): string | null {
  const salt = process.env.FORM_IP_SALT;
  if (!salt) return null;
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export async function allowSubmission(ipHash: string): Promise<boolean> {
  const admin = await createServiceRoleClient();
  const since = new Date(Date.now() - WINDOW_MS).toISOString();

  const { count } = await admin
    .from("form_submissions")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", since);
  if ((count ?? 0) >= MAX_PER_WINDOW) return false;

  await admin.from("form_submissions").insert({ ip_hash: ipHash });
  await admin
    .from("form_submissions")
    .delete()
    .lt("created_at", new Date(Date.now() - RETENTION_MS).toISOString());
  return true;
}
