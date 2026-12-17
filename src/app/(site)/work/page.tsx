import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo/metadata";
import { CTASection } from "@/components/sections/cta-section";
import { isTeam, listPublishedWork, TEAM_LABELS, type WorkItem } from "@/lib/work/data";
import { TEAM_OPTIONS } from "@/lib/admin/config";

export const metadata = pageMetadata({
  title: "Work",
  description: "Portfolio and case studies from SE GrowthX. AI agents, automation, web apps, design, video, and marketing.",
  path: "/work",
});

export const instant = false;

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ team?: string }>;
}) {
  const { team } = await searchParams;
  const activeTeam = isTeam(team) ? team : undefined;
  const items = await listPublishedWork(activeTeam);

  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">Our work</h1>
            <p className="mt-4 text-lg text-gray-600">
              Real projects, real results. Demo builds are clearly labeled.
            </p>
          </div>

          <nav aria-label="Filter work by team" className="mt-12 flex flex-wrap justify-center gap-2">
            <FilterLink href="/work" active={!activeTeam}>All</FilterLink>
            {TEAM_OPTIONS.map((option) => (
              <FilterLink key={option} href={`/work?team=${option}`} active={activeTeam === option}>
                {TEAM_LABELS[option]}
              </FilterLink>
            ))}
          </nav>

          {items.length === 0 ? (
            <p className="mt-12 text-center text-gray-600">No case studies are published yet.</p>
          ) : (
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <li key={item.id}>
                  <WorkCard item={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CTASection
        title="Like what you see?"
        subtitle="Let's build something like this for your business."
      />
    </>
  );
}

function FilterLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        active ? "bg-charcoal text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {children}
    </Link>
  );
}

export function WorkCard({ item }: { item: WorkItem }) {
  return (
    <Link
      href={`/work/${item.slug}`}
      className="group block overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-video bg-gray-100">
        {item.cover_image_url && item.cover_image_alt && (
          <Image
            src={item.cover_image_url}
            alt={item.cover_image_alt}
            fill
            unoptimized
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-orange-dark">
          {TEAM_LABELS[item.team]}
          {item.is_demo ? " · Demo build" : ""}
        </p>
        <h2 className="mt-2 text-lg font-semibold text-charcoal group-hover:text-orange-dark">{item.title}</h2>
        {item.industry && <p className="mt-1 text-sm text-gray-600">{item.industry}</p>}
        <p className="mt-4 text-sm font-medium text-orange-dark">View case study →</p>
      </div>
    </Link>
  );
}
