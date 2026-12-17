import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMarkdownEntry } from "@/lib/content/markdown";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/seo/json-ld";
import { MarkdownBody } from "@/components/sections/markdown-body";
import { CTASection } from "@/components/sections/cta-section";

interface PostData {
  title: string;
  description: string;
  publishedAt: string;
  author: string;
  draft?: boolean;
}

export const instant = false;

// No generateStaticParams: articles render on demand from the cached content loader.
// Cache Components rejects an empty static param list while every post is a draft.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getMarkdownEntry<PostData>("blog", slug);
  // Unknown or draft articles are kept out of search while the page returns 200.
  if (!post) return { title: "Article not found", robots: { index: false, follow: false } };
  return pageMetadata({
    title: post.data.title,
    description: post.data.description,
    path: `/insights/${slug}`,
  });
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getMarkdownEntry<PostData>("blog", slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.data.title,
          description: post.data.description,
          datePublished: post.data.publishedAt,
          author: { "@type": "Organization", name: post.data.author },
          publisher: { "@type": "Organization", name: "SE GrowthX" },
        }}
      />
      <article className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link href="/insights" className="text-sm font-medium text-orange-dark hover:text-charcoal">
            ← All insights
          </Link>
          <p className="mt-6 text-sm text-gray-500">
            {post.data.publishedAt} · {post.data.author}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-charcoal">{post.data.title}</h1>
          <div className="mt-6">
            <MarkdownBody markdown={post.body} />
          </div>
        </div>
      </article>
      <CTASection title="Have a project in mind?" subtitle="Book a free strategy call. We will tell you honestly whether we are the right fit." />
    </>
  );
}
