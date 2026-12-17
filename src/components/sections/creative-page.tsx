import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import { ProcessSteps } from "./process-steps";
import { FAQSection } from "./faq-section";
import { CTASection } from "./cta-section";

interface CreativePageProps {
  title: string;
  path: string;
  subtitle: string;
  whoItsFor: string;
  process: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaHref?: string;
  formPreselect?: string;
}

export function CreativePage({
  title,
  path,
  subtitle,
  whoItsFor,
  process,
  faq,
  ctaTitle,
  ctaSubtitle,
  ctaHref,
  formPreselect,
}: CreativePageProps) {
  const contactHref = formPreselect
    ? `/contact?service=${formPreselect}`
    : ctaHref || "/contact";

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ name: title, description: whoItsFor, path }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Creative Studio", path: "/creative" },
            { name: title, path },
          ]),
        ]}
      />
      {/* Hero */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/creative"
              className="text-sm text-gray-500 hover:text-charcoal"
            >
              ← Creative Studio
            </Link>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-lg text-gray-600">{subtitle}</p>
            <p className="mt-4 text-sm text-gray-500">{whoItsFor}</p>
            <div className="mt-8">
              <Link
                href={contactHref}
                className="inline-flex h-12 items-center justify-center rounded-lg bg-orange-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
              >
                Book a free strategy call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Work samples */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">Our work</h2>
          {/* TODO_REAL_CONTENT — Add real samples with category filter */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white"
              >
                <div className="aspect-video bg-gray-200" />
                <div className="p-4">
                  <p className="text-sm font-medium text-charcoal">
                    TODO_REAL_CONTENT
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Replace with real work sample.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages & pricing */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">
            Packages & pricing
          </h2>
          {/* TODO_REAL_CONTENT — Per-item and monthly retainer pricing */}
          <p className="mt-4 text-sm text-gray-500">
            TODO_REAL_CONTENT — Add real pricing packages, turnaround times, and
            revision policies.
          </p>
          <Link
            href="/pricing"
            className="mt-4 inline-block text-sm font-medium text-orange-dark hover:text-orange-hover"
          >
            See full pricing →
          </Link>
        </div>
      </section>

      {/* Process */}
      <ProcessSteps title="Our process" steps={process} />

      {/* Testimonials */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">
            What clients say
          </h2>
          {/* TODO_REAL_CONTENT — Real testimonials with written permission */}
          <p className="mt-4 text-sm text-gray-500">
            TODO_REAL_CONTENT — Add real testimonials.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection items={faq} />

      {/* CTA */}
      <CTASection
        title={ctaTitle}
        subtitle={ctaSubtitle}
        ctaHref={contactHref}
      />
    </>
  );
}
