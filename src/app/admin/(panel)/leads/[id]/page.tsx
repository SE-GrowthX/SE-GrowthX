import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin/auth";
import { LEAD_STATUSES, LEAD_WRITE_ROLES } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Notice } from "@/components/admin/notice";
import { addLeadNote, setLeadStatus } from "../actions";

const INPUT =
  "mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-charcoal focus:border-orange focus:ring-1 focus:ring-orange";

const MESSAGES: Record<string, string> = {
  saved: "Saved.",
  error: "Could not save. Check your access and try again.",
};

export const instant = false;

export default async function LeadDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const { saved, error } = await searchParams;
  const staff = await requireStaff();
  const supabase = await createServerSupabaseClient();

  const { data: lead } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
  if (!lead) notFound();

  const { data: notes } = await supabase
    .from("lead_notes")
    .select("id, content, created_at")
    .eq("lead_id", id)
    .order("created_at", { ascending: false });

  const canEdit = LEAD_WRITE_ROLES.includes(staff.role);
  const message = error ? MESSAGES.error : saved ? MESSAGES.saved : null;

  const details: [string, string | null][] = [
    ["Email", lead.email],
    ["Company", lead.company],
    ["Website", lead.website],
    ["Budget", lead.budget_range?.replace(/_/g, " ") ?? null],
    ["Team", lead.team.replace("_", " & ")],
    ["Source", lead.utm_source],
    ["Campaign", lead.utm_campaign],
    ["Landing page", lead.landing_page],
    ["Referrer", lead.referrer],
    ["Received", new Date(lead.created_at).toLocaleString("en-US")],
  ];

  return (
    <div className="max-w-4xl">
      <Link href="/admin/leads" className="text-sm text-gray-500 hover:text-charcoal">
        ← Leads
      </Link>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-charcoal">{lead.full_name}</h1>

      {message && (
        <div className="mt-6">
          <Notice tone={error ? "error" : "success"}>{message}</Notice>
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-gray-200 bg-white p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Project details</h2>
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-charcoal">{lead.details}</p>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-gray-500">Notes</h2>
          {canEdit && (
            <form action={addLeadNote.bind(null, id)} className="mt-4 space-y-3">
              <label htmlFor="note" className="sr-only">Add a note</label>
              <textarea id="note" name="content" rows={3} required maxLength={2000} placeholder="Add an internal note" className={INPUT} />
              <button type="submit" className="inline-flex h-10 items-center rounded-lg bg-charcoal px-4 text-sm font-semibold text-white hover:bg-gray-700">
                Add note
              </button>
            </form>
          )}
          <ul className="mt-6 space-y-4">
            {(notes ?? []).length === 0 && <li className="text-sm text-gray-500">No notes yet.</li>}
            {(notes ?? []).map((note) => (
              <li key={note.id} className="rounded-lg bg-gray-50 p-4">
                <p className="whitespace-pre-line text-sm text-charcoal">{note.content}</p>
                <p className="mt-2 text-xs text-gray-500">
                  {new Date(note.created_at).toLocaleString("en-US")}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <aside className="space-y-6">
          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Status</h2>
            <form action={setLeadStatus.bind(null, id)} className="mt-4 space-y-3">
              <label htmlFor="status" className="block text-sm font-medium text-charcoal">Stage</label>
              <select id="status" name="status" defaultValue={lead.status} disabled={!canEdit} className={INPUT}>
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replace("_", " ")}
                  </option>
                ))}
              </select>
              {canEdit && (
                <button type="submit" className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-orange-dark text-sm font-semibold text-white hover:bg-orange-hover">
                  Update status
                </button>
              )}
            </form>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Contact</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="break-words text-charcoal">{value ?? "—"}</dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </div>
  );
}
