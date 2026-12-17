"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";
import { LEAD_STATUSES, LEAD_WRITE_ROLES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { LeadStatus } from "@/lib/supabase/types";

function back(leadId: string, outcome: "saved" | "error"): never {
  redirect(`/admin/leads/${leadId}?${outcome === "saved" ? "saved=1" : "error=1"}`);
}

export async function setLeadStatus(leadId: string, formData: FormData) {
  const staff = await requireStaff();
  if (!LEAD_WRITE_ROLES.includes(staff.role)) back(leadId, "error");

  const status = formData.get("status");
  if (typeof status !== "string" || !LEAD_STATUSES.includes(status as LeadStatus)) {
    back(leadId, "error");
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("leads")
    .update({ status: status as LeadStatus })
    .eq("id", leadId);
  if (error) back(leadId, "error");

  await logActivity(supabase, staff.userId, "update", "lead", leadId, { status });
  revalidatePath("/admin/leads");
  back(leadId, "saved");
}

export async function addLeadNote(leadId: string, formData: FormData) {
  const staff = await requireStaff();
  const content = String(formData.get("content") ?? "").trim();
  if (!LEAD_WRITE_ROLES.includes(staff.role) || !content || content.length > 2000) {
    back(leadId, "error");
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase
    .from("lead_notes")
    .insert({ lead_id: leadId, author_id: staff.userId, content });
  if (error) back(leadId, "error");

  await logActivity(supabase, staff.userId, "create", "lead_note", leadId);
  back(leadId, "saved");
}
