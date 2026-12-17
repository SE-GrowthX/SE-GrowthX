import { pageMetadata } from "@/lib/seo/metadata";
import { getLegalDoc } from "@/lib/content/legal";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = pageMetadata({
  title: "Accessibility Statement",
  description: "Our commitment to WCAG 2.2 AA accessibility and how to request help.",
  path: "/accessibility",
});

export default async function AccessibilityPage() {
  return <LegalPage markdown={await getLegalDoc("accessibility")} />;
}
