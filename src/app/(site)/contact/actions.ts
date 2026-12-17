"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { leadSchema } from "@/lib/leads/schema";
import { teamForServiceNeed } from "@/lib/leads/routing";
import { notifyNewLead, sendAutoReply } from "@/lib/leads/notify";
import { allowSubmission, hashClientIp, verifyTurnstile } from "@/lib/leads/spam";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface ContactFormState {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
  attempt: number;
}

const HONEYPOT_FIELD = "website_confirm";
const TURNSTILE_FIELD = "cf-turnstile-response";

function failure(previous: ContactFormState, message: string, values: Record<string, string>, fieldErrors?: Record<string, string>): ContactFormState {
  return { status: "error", message, values, fieldErrors, attempt: previous.attempt + 1 };
}

export async function submitContact(
  previous: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && key !== TURNSTILE_FIELD) values[key] = value;
  }

  if (values[HONEYPOT_FIELD]) redirect("/thank-you");

  const parsed = leadSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      fieldErrors[field] ??= issue.message;
    }
    return failure(previous, "Please fix the highlighted fields.", values, fieldErrors);
  }

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const ipHash = hashClientIp(ip);
  if (!ipHash) {
    return failure(previous, "The form is not set up yet. Please email hello@segrowthx.com.", values);
  }

  const token = String(formData.get(TURNSTILE_FIELD) ?? "");
  if (!(await verifyTurnstile(token, ip))) {
    return failure(previous, "The spam check did not pass. Please try again.", values);
  }

  if (!(await allowSubmission(ipHash))) {
    return failure(previous, "Too many submissions from your network. Please try again in a few minutes.", values);
  }

  const lead = parsed.data;
  const team = teamForServiceNeed(lead.service_need);
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("leads").insert({ ...lead, team });
  if (error) {
    console.error("[contact] lead insert failed:", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    return failure(previous, "We could not save your message. Please try again or email hello@segrowthx.com.", values);
  }

  after(async () => {
    await notifyNewLead(lead, team);
    await sendAutoReply(lead, team);
  });

  redirect("/thank-you");
}
