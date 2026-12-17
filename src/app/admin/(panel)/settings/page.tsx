import { requireStaff } from "@/lib/admin/auth";
import { SETTING_FIELDS, SETTINGS_WRITE_ROLES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Notice } from "@/components/admin/notice";
import { saveSettings } from "./actions";

const INPUT =
  "mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-charcoal focus:border-orange focus:ring-1 focus:ring-orange disabled:bg-gray-100 disabled:text-gray-500";

export const instant = false;

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const staff = await requireStaff();
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase.from("site_settings").select("key, value");
  const stored = new Map((data ?? []).map((row) => [row.key, row.value ?? ""]));
  const canEdit = SETTINGS_WRITE_ROLES.includes(staff.role);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold tracking-tight text-charcoal">Site settings</h1>
      <p className="mt-1 text-sm text-gray-500">
        Used across the public site. Changes appear after the next page update.
      </p>

      <div className="mt-6 space-y-4">
        {error && <Notice tone="error">Could not save. Check the email and URL formats.</Notice>}
        {saved && !error && <Notice tone="success">Saved.</Notice>}
        {!canEdit && <Notice tone="info">Only admins can change site settings.</Notice>}
      </div>

      <form action={saveSettings} className="mt-8 space-y-6 rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
        {SETTING_FIELDS.map((field) => (
          <div key={field.key}>
            <label htmlFor={field.key} className="block text-sm font-medium text-charcoal">
              {field.label}
            </label>
            <input
              id={field.key}
              name={field.key}
              type={field.type}
              defaultValue={stored.get(field.key) ?? ""}
              disabled={!canEdit}
              className={INPUT}
            />
          </div>
        ))}

        {canEdit && (
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-orange-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
          >
            Save settings
          </button>
        )}
      </form>
    </div>
  );
}
