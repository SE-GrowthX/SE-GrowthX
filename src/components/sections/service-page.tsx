import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import { ProcessSteps } from "./process-steps";
import { FAQSection } from "./faq-section";
import { CTASection } from "./cta-section";

interface UseCase {
  industry: string;
  description: string;
}

interface ServicePageProps {
  title: string;
  path: string;
  whoItsFor: string;
  problem: string;
  deliverables: string[];
  useCases: UseCase[];
  process: { title: string; description: string }[];
  timeline: string;
  pricing: string;
  faq: { question: string; answer: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export function ServicePage({
  title,
  path,
  whoItsFor,
  problem,
  deliverables,
  useCases,
  process,
  timeline,
  pricing,
  faq,
  ctaTitle,
  ctaSubtitle,
}: ServicePageProps) {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ name: title, description: whoItsFor, path }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: title, path },
          ]),
        ]}
      />
      {/* Hero */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/services"
              className="text-sm text-gray-500 hover:text-charcoal"
            >
              ← Services
            </Link>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-lg text-gray-600">{whoItsFor}</p>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">The problem</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            {problem}
          </p>
        </div>
      </section>

      {/* Deliverables */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">What we deliver</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-orange-dark"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                <span className="text-sm text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">
            Use cases by industry
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {useCases.map((item) => (
              <div
                key={item.industry}
                className="rounded-lg border border-gray-200 bg-white p-6"
              >
                <h3 className="font-semibold text-charcoal">
                  {item.industry}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">Tech stack</h2>
          {/* TODO_REAL_CONTENT — Only logos/names of tools we actually use */}
          <p className="mt-4 text-sm text-gray-500">
            TODO_REAL_CONTENT — Add real tool logos and names.
          </p>
        </div>
      </section>

      {/* Process */}
      <ProcessSteps
        title="Process & timeline"
        subtitle={timeline}
        steps={process}
      />

      {/* Pricing */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">Pricing</h2>
          <p className="mt-4 text-lg text-gray-600">{pricing}</p>
          <Link
            href="/pricing"
            className="mt-4 inline-block text-sm font-medium text-orange-dark hover:text-orange-hover"
          >
            See full pricing →
          </Link>
        </div>
      </section>

      {/* Related case studies */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">Related work</h2>
          {/* TODO_REAL_CONTENT — Link to real case studies or demo builds */}
          <p className="mt-4 text-sm text-gray-500">
            TODO_REAL_CONTENT — Add related case studies.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection items={faq} />

      {/* CTA */}
      <CTASection title={ctaTitle} subtitle={ctaSubtitle} />
    </>
  );
}
