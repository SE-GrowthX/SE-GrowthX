import { getStaff } from "@/lib/admin/auth";
import { LEAD_STATUSES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const COLUMNS = [
  "created_at",
  "full_name",
  "email",
  "company",
  "website",
  "service_need",
  "budget_range",
  "team",
  "status",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "landing_page",
  "referrer",
  "details",
] as const;

function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  // Stops spreadsheet apps from running formulas found in form input.
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export async function GET(request: Request) {
  const staff = await getStaff();
  if (!staff) return new Response("Unauthorized", { status: 401 });

  const status = new URL(request.url).searchParams.get("status");
  const filter = LEAD_STATUSES.find((s) => s === status);

  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from("leads")
    .select(COLUMNS.join(", "))
    .order("created_at", { ascending: false });
  if (filter) query = query.eq("status", filter);
  const { data, error } = await query;
  if (error) return new Response("Could not export leads.", { status: 500 });

  const rows = (data ?? []) as unknown as Record<string, unknown>[];
  const lines = [COLUMNS.join(","), ...rows.map((row) => COLUMNS.map((c) => csvCell(row[c])).join(","))];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="leads.csv"',
      "Cache-Control": "no-store",
    },
  });
}
