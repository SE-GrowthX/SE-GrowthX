import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const staff = await requireStaff();
  const supabase = await createServerSupabaseClient();

  const [newLeads, totalLeads, draftCaseStudies, draftServices] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("leads").select("id", { count: "exact", head: true }),
    supabase.from("case_studies").select("id", { count: "exact", head: true }).eq("is_published", false),
    supabase.from("services").select("id", { count: "exact", head: true }).eq("is_published", false),
  ]);

  const stats = [
    { label: "New leads", value: newLeads.count ?? 0, href: "/admin/leads" },
    { label: "Total leads", value: totalLeads.count ?? 0, href: "/admin/leads" },
    { label: "Draft case studies", value: draftCaseStudies.count ?? 0, href: "/admin/case-studies" },
    { label: "Draft services", value: draftServices.count ?? 0, href: "/admin/services" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-charcoal">
        Welcome, {staff.fullName.split(" ")[0]}
      </h1>
      <p className="mt-1 text-sm text-gray-500">Here is what needs attention.</p>

      <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-6">
            <dt className="text-sm font-medium text-gray-500">{stat.label}</dt>
            <dd className="mt-2 text-3xl font-bold text-charcoal">{stat.value}</dd>
            <Link href={stat.href} className="mt-3 inline-block text-sm font-medium text-orange-dark hover:text-orange-hover">
              View →
            </Link>
          </div>
        ))}
      </dl>
    </div>
  );
}
