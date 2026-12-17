import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff, canWriteEntity } from "@/lib/admin/auth";
import { getEntityConfig } from "@/lib/admin/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const instant = false;

const STATUS_LABEL = {
  is_published: "Published",
  is_visible: "Visible",
  is_active: "Active",
} as const;

export default async function EntityListPage({
  params,
}: {
  params: Promise<{ entity: string }>;
}) {
  const { entity } = await params;
  const config = getEntityConfig(entity);
  if (!config) notFound();

  const staff = await requireStaff();
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from(config.table)
    .select("*")
    .order(config.orderColumn ?? "display_order", { ascending: true });
  const rows = (data ?? []) as unknown as Record<string, unknown>[];
  const canWrite = canWriteEntity(staff, config);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-charcoal">{config.label}</h1>
        {canWrite && (
          <Link
            href={`/admin/${entity}/new`}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-orange-dark px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
          >
            New {config.singular}
          </Link>
        )}
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Name</th>
              <th scope="col" className="px-4 py-3 font-medium">Order</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
              <th scope="col" className="px-4 py-3 font-medium">Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                  No {config.label.toLowerCase()} yet.
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const live = row[config.statusField] === true;
              return (
                <tr key={String(row.id)} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/${entity}/${String(row.id)}`}
                      className="font-medium text-charcoal hover:text-orange-dark"
                    >
                      {String(row[config.nameField] ?? "Untitled")}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{String(row.display_order ?? "—")}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        live ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {live ? STATUS_LABEL[config.statusField] : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(String(row.updated_at)).toLocaleDateString("en-US")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
