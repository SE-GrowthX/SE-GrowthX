import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database, TeamName } from "@/lib/supabase/types";
import { TEAM_OPTIONS } from "@/lib/admin/config";

// Public reads use the anon key. Row-level security only returns published rows.
export type WorkItem = Database["public"]["Tables"]["case_studies"]["Row"];

export const TEAM_LABELS: Record<TeamName, string> = {
  software_ai: "Software & AI",
  design: "Design",
  video: "Video",
  marketing: "Marketing",
};

export function isTeam(value: string | undefined): value is TeamName {
  return (TEAM_OPTIONS as readonly string[]).includes(value ?? "");
}

function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Supabase public keys are not set.");
  return createClient<Database>(url, key, { auth: { persistSession: false } });
}

export async function listPublishedWork(team?: TeamName): Promise<WorkItem[]> {
  let query = publicClient()
    .from("case_studies")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true });
  if (team) query = query.eq("team", team);

  const { data, error } = await query;
  if (error) throw new Error(`Could not load work: ${error.message}`);
  return data ?? [];
}

export async function getPublishedWork(slug: string): Promise<WorkItem | null> {
  const { data, error } = await publicClient()
    .from("case_studies")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) throw new Error(`Could not load work item: ${error.message}`);
  return data;
}
