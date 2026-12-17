"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";
import { SETTING_FIELDS, SETTINGS_WRITE_ROLES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function saveSettings(formData: FormData) {
  const staff = await requireStaff();
  if (!SETTINGS_WRITE_ROLES.includes(staff.role)) redirect("/admin/settings?error=1");

  const rows = [];
  for (const field of SETTING_FIELDS) {
    const value = String(formData.get(field.key) ?? "").trim();
    if (field.type === "email" && value && !EMAIL_PATTERN.test(value)) {
      redirect("/admin/settings?error=1");
    }
    if (field.type === "url" && value && !/^https:\/\//.test(value)) {
      redirect("/admin/settings?error=1");
    }
    rows.push({ key: field.key, value: value || null, updated_by: staff.userId });
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("site_settings").upsert(rows, { onConflict: "key" });
  if (error) redirect("/admin/settings?error=1");

  await logActivity(supabase, staff.userId, "update", "site_settings", null);
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}
