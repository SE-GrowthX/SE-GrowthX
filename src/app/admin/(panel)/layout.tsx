import { requireStaff } from "@/lib/admin/auth";
import { NAV_ITEMS, ROLE_LABELS } from "@/lib/admin/config";
import { Sidebar } from "@/components/admin/sidebar";

export default async function PanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const staff = await requireStaff();
  const items = NAV_ITEMS.filter((item) => item.roles.includes(staff.role)).map(
    ({ href, label }) => ({ href, label })
  );

  return (
    <div className="flex flex-col lg:flex-row">
      <Sidebar
        items={items}
        staffName={staff.fullName}
        roleLabel={ROLE_LABELS[staff.role]}
      />
      <main id="main-content" className="min-w-0 flex-1 p-6 lg:p-10">
        {children}
      </main>
    </div>
  );
}
