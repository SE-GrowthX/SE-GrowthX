import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AttributionCapture } from "@/components/tracking/attribution-capture";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <AttributionCapture />
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
