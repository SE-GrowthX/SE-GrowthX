import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Services",
  description: "AI agents, workflow automation, and custom web/SaaS development for US businesses. Fixed-scope projects from $1,500.",
  path: "/services",
});

const services = [
  {
    title: "AI Agents & Chatbots",
    description:
      "Deploy intelligent AI assistants that answer customer questions, qualify leads, book meetings, and handle support — 24/7.",
    href: "/services/ai-agents",
    tag: "Most popular",
  },
  {
    title: "Workflow Automation",
    description:
      "Connect your CRM, email, documents, and tools into automated workflows. Stop copying data between apps.",
    href: "/services/automation",
    tag: null,
  },
  {
    title: "Web & SaaS Development",
    description:
      "Custom web apps, MVPs, and dashboards built to your spec. From idea to production in weeks.",
    href: "/services/web-saas",
    tag: null,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              AI and software that works as hard as you do.
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Three ways we help US businesses automate, build, and grow.
            </p>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {services.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex flex-col rounded-xl border border-gray-200 bg-white p-8 transition-shadow hover:shadow-md"
              >
                {item.tag && (
                  <span className="absolute -top-3 left-6 rounded-full bg-orange-dark px-3 py-1 text-xs font-semibold text-white">
                    {item.tag}
                  </span>
                )}
                <h2 className="text-xl font-semibold text-charcoal group-hover:text-orange-dark">
                  {item.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
                <span className="mt-6 text-sm font-medium text-orange-dark">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-12 text-center text-gray-600">
            Need design, video, or marketing? Visit our{" "}
            <Link
              href="/creative"
              className="font-medium text-orange-dark hover:text-orange-hover"
            >
              Creative Studio
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection
        title="Not sure what you need?"
        subtitle="Book a free strategy call — we'll figure it out together."
      />
    </>
  );
}
