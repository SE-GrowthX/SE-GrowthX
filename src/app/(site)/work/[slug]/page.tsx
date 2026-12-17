import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/json-ld";
import { CTASection } from "@/components/sections/cta-section";
import { getPublishedWork, TEAM_LABELS } from "@/lib/work/data";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getPublishedWork(slug);
  if (!item) return { title: "Case study not found", robots: { index: false, follow: false } };
  return pageMetadata({
    title: item.meta_title ?? item.title,
    description: item.meta_description ?? item.challenge?.slice(0, 160) ?? item.title,
    path: `/work/${item.slug}`,
  });
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getPublishedWork(slug);
  if (!item) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: item.title, path: `/work/${item.slug}` },
        ])}
      />
      <article className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/work" className="text-sm font-medium text-orange-dark hover:text-charcoal">
            ← All work
          </Link>
          <p className="mt-6 text-xs font-medium uppercase tracking-wider text-orange-dark">
            {TEAM_LABELS[item.team]}
            {item.is_demo ? " · Demo build" : ""}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">{item.title}</h1>

          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            {item.is_demo ? (
              <div>
                <dt className="font-medium text-charcoal">Type</dt>
                <dd className="text-gray-600">Demo build. Not client work.</dd>
              </div>
            ) : item.client_name ? (
              <div>
                <dt className="font-medium text-charcoal">Client</dt>
                <dd className="text-gray-600">{item.client_name}</dd>
              </div>
            ) : null}
            {item.industry && (
              <div>
                <dt className="font-medium text-charcoal">Industry</dt>
                <dd className="text-gray-600">{item.industry}</dd>
              </div>
            )}
          </dl>

          {item.cover_image_url && item.cover_image_alt && (
            <div className="relative mt-10 aspect-video overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={item.cover_image_url}
                alt={item.cover_image_alt}
                fill
                unoptimized
                priority
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          {item.challenge && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold text-charcoal">Challenge</h2>
              <p className="mt-4 whitespace-pre-line leading-relaxed text-gray-700">{item.challenge}</p>
            </section>
          )}
          {item.solution && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold text-charcoal">Solution</h2>
              <p className="mt-4 whitespace-pre-line leading-relaxed text-gray-700">{item.solution}</p>
            </section>
          )}
          {item.tech_stack.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold text-charcoal">Tech stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.tech_stack.map((tool) => (
                  <li key={tool} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {tool}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
      <CTASection
        title="Want something like this?"
        subtitle="Book a free strategy call. We will tell you honestly whether it fits."
      />
    </>
  );
}
