"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";
import { MEDIA_WRITE_ROLES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const MAX_BYTES = 5 * 1024 * 1024;
const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function uploadMedia(formData: FormData) {
  const staff = await requireStaff();
  if (!MEDIA_WRITE_ROLES.includes(staff.role)) redirect("/admin/media?error=permission");

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0 || file.size > MAX_BYTES || !EXTENSIONS[file.type]) {
    redirect("/admin/media?error=file");
  }

  const alt = String(formData.get("alt_text") ?? "").trim();
  if (!alt) redirect("/admin/media?error=alt");

  const path = `${randomUUID()}.${EXTENSIONS[file.type]}`;
  const supabase = await createServerSupabaseClient();

  const { error: uploadError } = await supabase.storage
    .from("media")
    .upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (uploadError) redirect("/admin/media?error=upload");

  const { data: publicUrl } = supabase.storage.from("media").getPublicUrl(path);

  const { data: row, error: insertError } = await supabase
    .from("media")
    .insert({
      url: publicUrl.publicUrl,
      filename: file.name.slice(0, 200),
      alt_text: alt,
      mime_type: file.type,
      size_bytes: file.size,
      uploaded_by: staff.userId,
    })
    .select("id")
    .single();
  if (insertError) redirect("/admin/media?error=upload");

  await logActivity(supabase, staff.userId, "create", "media", row.id);
  redirect("/admin/media?saved=1");
}
