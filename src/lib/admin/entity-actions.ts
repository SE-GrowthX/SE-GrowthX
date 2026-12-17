"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { canWriteEntity, requireStaff } from "./auth";
import { getEntityConfig } from "./config";
import { logActivity } from "./activity";
import { formDataToValues, parseEntityForm, type FormValues } from "./form";
import { REDIRECTS_CACHE_TAG } from "@/lib/redirects/cache";

export interface EntityFormState {
  status: "idle" | "saved" | "error";
  message?: string;
  values?: FormValues;
}

function fail(message: string, values: FormValues): EntityFormState {
  return { status: "error", message, values };
}

export async function saveEntity(
  slug: string,
  id: string,
  _previous: EntityFormState,
  formData: FormData
): Promise<EntityFormState> {
  const config = getEntityConfig(slug);
  const values = formDataToValues(formData);
  if (!config) return fail("Unknown section.", values);

  const staff = await requireStaff();
  if (!canWriteEntity(staff, config)) {
    return fail("Your role cannot edit this content.", values);
  }

  const parsed = parseEntityForm(config, formData);
  if ("error" in parsed) return fail(parsed.error, values);
  const row = parsed.row;

  if (config.teamScoped && staff.role === "team_lead" && row.team !== staff.team) {
    return fail("Team leads can only manage their own team.", values);
  }

  const validation = config.validate?.(row);
  if (validation) return fail(validation, values);

  const supabase = await createServerSupabaseClient();
  const isNew = id === "new";
  let savedId = id;

  if (isNew) {
    const { data, error } = await supabase
      .from(config.table)
      .insert(row as never)
      .select("id")
      .single();
    if (error || !data) return fail(error?.message ?? "Could not create.", values);
    savedId = data.id;
  } else {
    const { error } = await supabase
      .from(config.table)
      .update(row as never)
      .eq("id", id);
    if (error) return fail(error.message, values);
  }

  await logActivity(supabase, staff.userId, isNew ? "create" : "update", config.table, savedId, {
    title: row[config.nameField],
  });

  revalidatePath(`/admin/${slug}`);
  for (const path of config.publicPaths) revalidatePath(path);
  if (config.table === "redirects") updateTag(REDIRECTS_CACHE_TAG);

  if (isNew) redirect(`/admin/${slug}/${savedId}?saved=1`);

  return { status: "saved", values };
}
