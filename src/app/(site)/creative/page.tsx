import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Creative Studio",
  description: "Design, video, and marketing from the same team that builds your software. Fast turnaround, flexible pricing.",
  path: "/creative",
});

const creativeServices = [
  {
    title: "Graphic Design",
    description:
      "Branding, social media, presentations, print — delivered on a turnaround TODO_REAL_CONTENT.",
    href: "/creative/design",
  },
  {
    title: "Video Editing",
    description:
      "Social reels, YouTube edits, motion graphics, brand videos — turnaround TODO_REAL_CONTENT.",
    href: "/creative/video",
  },
  {
    title: "Digital Marketing",
    description:
      "SEO, ads, social media, email — monthly retainers with clear KPIs.",
    href: "/creative/marketing",
  },
];

const whyCreative = [
  {
    title: "Fast turnaround",
    description: "Turnaround: TODO_REAL_CONTENT.",
  },
  {
    title: "Flexible",
    description: "Per-item pricing or monthly retainer.",
  },
  {
    title: "Consistent",
    description: "Same team, same quality, every time.",
  },
  {
    title: "Integrated",
    description: "Works seamlessly with our software and AI team.",
  },
];

export default function CreativePage() {
  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-block rounded-full bg-orange/10 px-4 py-1.5 text-sm font-medium text-orange-dark">
              Creative Studio
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              Creative services that keep up with your growth.
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Design, video, and marketing from the same team that builds your
              software — or standalone.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {creativeServices.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-gray-200 bg-white p-8 transition-shadow hover:shadow-md"
              >
                <h2 className="text-xl font-semibold text-charcoal group-hover:text-orange-dark">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
                <span className="mt-6 inline-block text-sm font-medium text-orange-dark">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Why our Creative Studio?
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyCreative.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need something specific?"
        subtitle="Tell us what you need and we'll put together a custom proposal."
      />
    </>
  );
}
