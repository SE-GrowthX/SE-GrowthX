import { notFound } from "next/navigation";
import Link from "next/link";
import { requireStaff, canWriteEntity } from "@/lib/admin/auth";
import { getEntityConfig } from "@/lib/admin/config";
import { toFormValues, type Row } from "@/lib/admin/form";
import { saveEntity } from "@/lib/admin/entity-actions";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { EntityForm } from "@/components/admin/entity-form";

export const instant = false;

export default async function EditEntityPage({
  params,
  searchParams,
}: {
  params: Promise<{ entity: string; id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { entity, id } = await params;
  const { saved } = await searchParams;
  const config = getEntityConfig(entity);
  if (!config) notFound();

  const staff = await requireStaff();
  let row: Row | null = null;

  if (id !== "new") {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from(config.table)
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (!data) notFound();
    row = data as Row;
  }

  const readOnly = !canWriteEntity(staff, config);
  const title = id === "new" ? `New ${config.singular}` : String(row?.[config.nameField] ?? config.singular);
  const initial = toFormValues(config, row);
  const action = saveEntity.bind(null, entity, id);

  return (
    <div className="max-w-3xl">
      <Link href={`/admin/${entity}`} className="text-sm text-gray-500 hover:text-charcoal">
        ← {config.label}
      </Link>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-charcoal">{title}</h1>

      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
        <EntityForm
          key={id}
          fields={config.fields}
          initial={initial}
          action={action}
          readOnly={readOnly}
          savedNotice={saved === "1"}
        />
      </div>
    </div>
  );
}
