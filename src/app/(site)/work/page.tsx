import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Work",
  description: "Portfolio and case studies from SE GrowthX. AI agents, automation, web apps, design, video, and marketing.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              Our work
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Real projects, real results. Demo builds are clearly labeled.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {["All", "AI & Software", "Design", "Video", "Marketing"].map(
              (tab) => (
                <button
                  key={tab}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    tab === "All"
                      ? "bg-charcoal text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {/* TODO_REAL_CONTENT — Replace with real case studies and portfolio items */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="aspect-video bg-gray-200" />
                <div className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-orange-dark">
                    TODO_REAL_CONTENT
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-charcoal">
                    Project placeholder {i}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Replace with real case study or portfolio item.
                  </p>
                  <Link
                    href={`/work/project-${i}`}
                    className="mt-4 inline-block text-sm font-medium text-orange-dark hover:text-orange-hover"
                  >
                    View case study →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Like what you see?"
        subtitle="Let's build something like this for your business."
      />
    </>
  );
}
