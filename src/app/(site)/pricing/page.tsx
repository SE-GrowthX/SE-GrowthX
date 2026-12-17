import { pageMetadata } from "@/lib/seo/metadata";
import { PricingView } from "@/components/pricing/pricing-view";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Fixed-scope projects from $1,500 for AI agents, automation and web builds. Creative packages and monthly retainers. Milestone payments and clear revision policy.",
  path: "/pricing",
});

export default function PricingPage() {
  return <PricingView />;
}
