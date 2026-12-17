import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { LEAD_STATUSES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const SERVICE_LABELS: Record<string, string> = {
  ai_chatbot: "AI agent / chatbot",
  automation: "Automation",
  web_saas: "Web / SaaS",
  design: "Graphic design",
  video: "Video editing",
  marketing: "Digital marketing",
  other: "Other",
};

export const instant = false;

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireStaff();
  const { status } = await searchParams;
  const filter = LEAD_STATUSES.find((s) => s === status);

  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from("leads")
    .select("id, full_name, company, service_need, team, status, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (filter) query = query.eq("status", filter);
  const { data } = await query;
  const leads = data ?? [];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-charcoal">Leads</h1>
        <Link
          href={`/admin/leads/export${filter ? `?status=${filter}` : ""}`}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-charcoal hover:bg-gray-50"
        >
          Export CSV
        </Link>
      </div>

      <nav aria-label="Filter by status" className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/admin/leads"
          className={`rounded-full px-3 py-1.5 text-xs font-medium ${!filter ? "bg-charcoal text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          All
        </Link>
        {LEAD_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/leads?status=${s}`}
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${filter === s ? "bg-charcoal text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          >
            {s.replace("_", " ")}
          </Link>
        ))}
      </nav>

      <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Name</th>
              <th scope="col" className="px-4 py-3 font-medium">Company</th>
              <th scope="col" className="px-4 py-3 font-medium">Need</th>
              <th scope="col" className="px-4 py-3 font-medium">Team</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 font-medium">Received</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {leads.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  No leads here yet.
                </td>
              </tr>
            )}
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <Link href={`/admin/leads/${lead.id}`} className="font-medium text-charcoal hover:text-orange-dark">
                    {lead.full_name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-600">{lead.company ?? "—"}</td>
                <td className="px-4 py-3 text-gray-600">{SERVICE_LABELS[lead.service_need] ?? lead.service_need}</td>
                <td className="px-4 py-3 text-gray-600">{lead.team.replace("_", " & ")}</td>
                <td className="px-4 py-3 capitalize text-gray-700">{lead.status.replace("_", " ")}</td>
                <td className="px-4 py-3 text-gray-500">
                  {new Date(lead.created_at).toLocaleDateString("en-US")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
