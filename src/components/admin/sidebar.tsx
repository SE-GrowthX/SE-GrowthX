"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/admin/auth-actions";

interface SidebarProps {
  items: readonly { href: string; label: string }[];
  staffName: string;
  roleLabel: string;
}

export function Sidebar({ items, staffName, roleLabel }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="border-b border-gray-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r">
      <div className="flex flex-col gap-6 p-4 lg:h-full lg:p-6">
        <div>
          <p className="text-base font-bold text-charcoal">SE GrowthX</p>
          <p className="text-xs text-gray-500">Admin dashboard</p>
        </div>

        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col">
          {items.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-charcoal text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-charcoal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 border-t border-gray-200 pt-4">
          <div>
            <p className="text-sm font-medium text-charcoal">{staffName}</p>
            <p className="text-xs text-gray-500">{roleLabel}</p>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="text-sm font-medium text-orange-dark hover:text-charcoal"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
