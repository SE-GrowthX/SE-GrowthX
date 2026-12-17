import { REDIRECTS_CACHE_TAG } from "./cache";

export interface RedirectRule {
  destination: string;
  status_code: number;
}

// Loads all active redirects in one request, cached under a tag. The table is
// small, so one cached list is cheaper than a database query on every page view.
export async function loadRedirects(): Promise<Map<string, RedirectRule>> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return new Map();

  const response = await fetch(
    `${url}/rest/v1/redirects?select=source_path,destination,status_code&is_active=eq.true`,
    {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { tags: [REDIRECTS_CACHE_TAG], revalidate: 3600 },
    }
  );
  if (!response.ok) return new Map();

  const rows = (await response.json()) as {
    source_path: string;
    destination: string;
    status_code: number;
  }[];
  return new Map(
    rows.map((row) => [row.source_path, { destination: row.destination, status_code: row.status_code }])
  );
}
