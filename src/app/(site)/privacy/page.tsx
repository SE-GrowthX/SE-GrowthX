import { pageMetadata } from "@/lib/seo/metadata";
import { getLegalDoc } from "@/lib/content/legal";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How SE GrowthX collects, uses and protects your information.",
  path: "/privacy",
});

export default async function PrivacyPage() {
  return <LegalPage markdown={await getLegalDoc("privacy")} />;
}
