import Link from "next/link";
import { loadMarkdownCollection } from "@/lib/content/markdown";
import { pageMetadata } from "@/lib/seo/metadata";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Insights",
  description: "Practical notes on automation, AI assistants and shipping software for small teams.",
  path: "/insights",
});

interface PostData {
  title: string;
  description: string;
  publishedAt: string;
  draft?: boolean;
}

export default async function InsightsPage() {
  const posts = (await loadMarkdownCollection<PostData>("blog")).sort((a, b) =>
    b.data.publishedAt.localeCompare(a.data.publishedAt)
  );

  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">Insights</h1>
          <p className="mt-4 text-lg text-gray-600">
            Short, practical notes on automation, AI assistants and shipping software for small teams.
          </p>

          <ul className="mt-12 divide-y divide-gray-200">
            {posts.length === 0 && (
              <li className="py-8 text-gray-500">New articles are on the way.</li>
            )}
            {posts.map((post) => (
              <li key={post.slug} className="py-8">
                <p className="text-sm text-gray-500">{post.data.publishedAt}</p>
                <h2 className="mt-2 text-2xl font-semibold text-charcoal">
                  <Link href={`/insights/${post.slug}`} className="hover:text-orange-dark">
                    {post.data.title}
                  </Link>
                </h2>
                <p className="mt-2 text-gray-600">{post.data.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTASection title="Have a project in mind?" subtitle="Book a free strategy call. We will tell you honestly whether we are the right fit." />
    </>
  );
}
