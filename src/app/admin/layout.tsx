import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | SE GrowthX Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-gray-50 text-charcoal">{children}</div>;
}
