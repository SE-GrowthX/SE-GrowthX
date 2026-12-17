import { pageMetadata } from "@/lib/seo/metadata";
import { getLegalDoc } from "@/lib/content/legal";
import { LegalPage } from "@/components/sections/legal-page";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: "Terms for using the SE GrowthX website.",
  path: "/terms",
});

export default async function TermsPage() {
  return <LegalPage markdown={await getLegalDoc("terms")} />;
}
