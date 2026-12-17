import Link from "next/link";
import { loadMarkdownCollection } from "@/lib/content/markdown";
import { pageMetadata } from "@/lib/seo/metadata";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Industries",
  description: "Software and automation for marketing agencies, SaaS startups and service businesses.",
  path: "/industries",
});

interface IndustryData {
  title: string;
  description: string;
  industry: string;
  order: number;
  draft?: boolean;
}

export default async function IndustriesPage() {
  const industries = (await loadMarkdownCollection<IndustryData>("industries")).sort(
    (a, b) => a.data.order - b.data.order
  );

  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">Industries we build for</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            We work with US small agencies, early-stage SaaS teams and service businesses.
          </p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {industries.map((item) => (
              <li key={item.slug} className="rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-charcoal">
                  <Link href={`/industries/${item.slug}`} className="hover:text-orange-dark">
                    {item.data.industry}
                  </Link>
                </h2>
                <p className="mt-3 text-gray-600">{item.data.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTASection title="Have a project in mind?" subtitle="Book a free strategy call. We will tell you honestly whether we are the right fit." />
    </>
  );
}
