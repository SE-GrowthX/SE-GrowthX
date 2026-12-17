import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { ProcessSteps } from "@/components/sections/process-steps";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Digital Marketing",
  description: "SEO, paid ads, social media, and email marketing for US businesses. Monthly retainers with clear KPIs.",
  path: "/creative/marketing",
});

const services = [
  {
    title: "SEO",
    description:
      "Technical SEO, on-page optimization, keyword research, and content strategy.",
  },
  {
    title: "Paid Ads",
    description:
      "Google Ads, Meta Ads, LinkedIn Ads — campaign setup, management, and optimization.",
  },
  {
    title: "Social Media",
    description:
      "Content calendar, posting, community management, and analytics.",
  },
  {
    title: "Email Marketing",
    description:
      "Drip campaigns, newsletters, list management, and automations.",
  },
];

export default function MarketingPage() {
  return (
    <>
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
              Digital Marketing
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              SEO, ads, social media, and email — monthly retainers with clear
              KPIs.
            </p>
            <p className="mt-4 text-sm text-gray-500">
              For businesses that want to grow online but don&apos;t have the
              bandwidth to run marketing in-house.
            </p>
            <div className="mt-8">
              <Link
                href="/contact?service=marketing"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-orange-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
              >
                Book a free strategy call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">What we cover</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {services.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-gray-200 bg-white p-6"
              >
                <h3 className="font-semibold text-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retainers */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">
            Monthly retainers
          </h2>
          {/* TODO_REAL_CONTENT — Real retainer packages with pricing */}
          <p className="mt-4 text-sm text-gray-500">
            TODO_REAL_CONTENT — Add real monthly retainer packages and pricing.
          </p>
          <Link
            href="/pricing"
            className="mt-4 inline-block text-sm font-medium text-orange-dark hover:text-orange-hover"
          >
            See full pricing →
          </Link>
        </div>
      </section>

      <ProcessSteps
        title="Our process"
        steps={[
          {
            title: "Audit",
            description:
              "We review your current marketing, analytics, and competitors.",
          },
          {
            title: "Strategy",
            description:
              "We build a channel-by-channel plan with clear KPIs.",
          },
          {
            title: "Execute",
            description:
              "Our team runs campaigns, creates content, and manages your channels.",
          },
          {
            title: "Report",
            description:
              "Monthly reports with what worked, what didn't, and next steps.",
          },
        ]}
      />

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

      <FAQSection
        items={[
          {
            question: "How long before we see results?",
            answer:
              "SEO takes 3–6 months for meaningful organic traffic. Paid ads can show results in the first week. We set expectations honestly upfront.",
          },
          {
            question: "Do you require a long-term contract?",
            answer:
              "No. We work on month-to-month retainers. If we're not delivering, you can cancel anytime.",
          },
          {
            question: "What tools do you use?",
            answer:
              "Google Analytics, Google Search Console, Ahrefs, Semrush, Meta Business Suite, Mailchimp/ConvertKit, and platform-native analytics.",
          },
          {
            question: "Can you work with our existing campaigns?",
            answer:
              "Yes. We can audit and optimize what you already have, or build new campaigns from scratch.",
          },
        ]}
      />

      <CTASection
        title="Ready to grow?"
        subtitle="Book a free strategy call and we'll audit your current marketing."
        ctaHref="/contact?service=marketing"
      />
    </>
  );
}
