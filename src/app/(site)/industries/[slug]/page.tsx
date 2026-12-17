import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMarkdownEntry, loadMarkdownCollection } from "@/lib/content/markdown";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { MarkdownBody } from "@/components/sections/markdown-body";
import { CTASection } from "@/components/sections/cta-section";

interface IndustryData {
  title: string;
  description: string;
  industry: string;
  order: number;
  draft?: boolean;
}

export async function generateStaticParams() {
  const items = await loadMarkdownCollection<IndustryData>("industries");
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getMarkdownEntry<IndustryData>("industries", slug);
  if (!item) return {};
  return pageMetadata({
    title: item.data.title,
    description: item.data.description,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getMarkdownEntry<IndustryData>("industries", slug);
  if (!item) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: item.data.industry, path: `/industries/${slug}` },
        ])}
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link href="/industries" className="text-sm font-medium text-orange-dark hover:text-charcoal">
            ← All industries
          </Link>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-charcoal">{item.data.title}</h1>
          <MarkdownBody markdown={item.body} />
        </div>
      </section>
      <CTASection title="Have a project in mind?" subtitle="Book a free strategy call. We will tell you honestly whether we are the right fit." />
    </>
  );
}
