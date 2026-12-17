import Script from "next/script";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AttributionCapture } from "@/components/tracking/attribution-capture";
import { ClickTracker } from "@/components/tracking/click-tracker";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { gtmSnippet } from "@/lib/consent/bootstrap-script";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/;

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {GTM_ID_PATTERN.test(GTM_ID) && (
        <Script id="gtm" strategy="afterInteractive">
          {gtmSnippet(GTM_ID)}
        </Script>
      )}
      <AttributionCapture />
      <ClickTracker />
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <ConsentBanner />
    </>
  );
}
