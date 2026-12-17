"use server";

import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { logActivity } from "@/lib/admin/activity";
import { MEDIA_WRITE_ROLES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isAcceptedImage, uploadImage } from "@/lib/storage/r2";

export async function uploadMedia(formData: FormData) {
  const staff = await requireStaff();
  if (!MEDIA_WRITE_ROLES.includes(staff.role)) redirect("/admin/media?error=permission");

  const file = formData.get("file");
  if (!(file instanceof File) || !isAcceptedImage(file)) {
    redirect("/admin/media?error=file");
  }

  const alt = String(formData.get("alt_text") ?? "").trim();
  if (!alt) redirect("/admin/media?error=alt");

  let image;
  try {
    image = await uploadImage(file);
  } catch {
    redirect("/admin/media?error=upload");
  }

  const supabase = await createServerSupabaseClient();
  const { data: row, error: insertError } = await supabase
    .from("media")
    .insert({
      url: image.url,
      filename: file.name.slice(0, 200),
      alt_text: alt,
      mime_type: "image/webp",
      size_bytes: image.sizeBytes,
      width: image.width,
      height: image.height,
      uploaded_by: staff.userId,
    })
    .select("id")
    .single();
  if (insertError) redirect("/admin/media?error=upload");

  await logActivity(supabase, staff.userId, "create", "media", row.id);
  redirect("/admin/media?saved=1");
}
