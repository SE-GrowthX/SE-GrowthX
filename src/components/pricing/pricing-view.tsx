"use client";

import { useState } from "react";
import Link from "next/link";
import { CTASection } from "@/components/sections/cta-section";
import { FAQSection } from "@/components/sections/faq-section";

const softwarePricing = [
  {
    name: "Fixed-scope project",
    forWhom: "Chatbots, automation, websites",
    price: "Starting at $1,500",
    features: [
      "Clear scope document before work starts",
      "Milestone-based payments",
      "Weekly demos",
      "100% code ownership",
      "NDA included",
    ],
  },
  {
    name: "MVP / SaaS build",
    forWhom: "Startups validating an idea",
    price: "Starting at $3,000",
    features: [
      "Requirements workshop",
      "UI/UX design included",
      "Agile sprints with weekly demos",
      "Deployment to your infrastructure",
      "30 days post-launch support",
    ],
  },
  {
    name: "Monthly retainer",
    forWhom: "Agencies, ongoing work",
    price: "TODO_REAL_CONTENT",
    features: [
      "Dedicated developer(s)",
      "Flexible hours",
      "Direct Slack access",
      "Priority scheduling",
      "Monthly billing",
    ],
  },
];

const creativePricing = [
  {
    name: "Graphic Design",
    price: "TODO_REAL_CONTENT",
    turnaround: "TODO_REAL_CONTENT",
    features: [
      "Per-item pricing or monthly retainer",
      "Up to 2 revision rounds",
      "All source files included",
      "Branding, social, print, presentations",
    ],
  },
  {
    name: "Video Editing",
    price: "TODO_REAL_CONTENT",
    turnaround: "TODO_REAL_CONTENT",
    features: [
      "Per-video pricing or monthly retainer",
      "Up to 2 revision rounds",
      "Platform-specific exports",
      "Reels, YouTube, motion graphics",
    ],
  },
  {
    name: "Digital Marketing",
    price: "TODO_REAL_CONTENT",
    turnaround: "TODO_REAL_CONTENT",
    features: [
      "SEO, ads, social, email",
      "Monthly reports with KPIs",
      "Month-to-month, cancel anytime",
      "Strategy + execution",
    ],
  },
];

export function PricingView() {
  const [activeTab, setActiveTab] = useState<"software" | "creative">(
    "software"
  );

  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              Simple, honest pricing
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Fixed prices. No hourly surprises. You know the cost before we
              start.
            </p>
          </div>

          {/* Tabs */}
          <div className="mt-12 flex justify-center">
            <div className="inline-flex rounded-lg border border-gray-200 p-1">
              <button
                onClick={() => setActiveTab("software")}
                className={`rounded-md px-6 py-2 text-sm font-medium transition-colors ${
                  activeTab === "software"
                    ? "bg-charcoal text-white"
                    : "text-gray-600 hover:text-charcoal"
                }`}
              >
                Software & AI
              </button>
              <button
                onClick={() => setActiveTab("creative")}
                className={`rounded-md px-6 py-2 text-sm font-medium transition-colors ${
                  activeTab === "creative"
                    ? "bg-charcoal text-white"
                    : "text-gray-600 hover:text-charcoal"
                }`}
              >
                Creative
              </button>
            </div>
          </div>

          {/* Software pricing */}
          {activeTab === "software" && (
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {softwarePricing.map((plan) => (
                <div
                  key={plan.name}
                  className="flex flex-col rounded-xl border border-gray-200 bg-white p-8"
                >
                  <h3 className="text-lg font-semibold text-charcoal">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{plan.forWhom}</p>
                  <p className="mt-4 text-2xl font-bold text-charcoal">
                    {plan.price}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-orange-dark"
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
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="mt-8 inline-flex h-10 items-center justify-center rounded-lg bg-orange-dark px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
                  >
                    Book a call
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Creative pricing */}
          {activeTab === "creative" && (
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {creativePricing.map((plan) => (
                <div
                  key={plan.name}
                  className="flex flex-col rounded-xl border border-gray-200 bg-white p-8"
                >
                  <h3 className="text-lg font-semibold text-charcoal">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Turnaround: {plan.turnaround}
                  </p>
                  <p className="mt-4 text-2xl font-bold text-charcoal">
                    {plan.price}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-orange-dark"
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
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="mt-8 inline-flex h-10 items-center justify-center rounded-lg bg-orange-dark px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
                  >
                    Book a call
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* What's included */}
          <div className="mt-16 mx-auto max-w-3xl">
            <h2 className="text-center text-2xl font-bold text-charcoal">
              What&apos;s included in every project
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Fixed scope and price",
                "Milestone-based payments",
                "Weekly progress demos",
                "100% IP ownership",
                "NDA included",
                "Direct Slack/Zoom access",
                "Post-launch support",
                "No hidden fees",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-gray-700"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-orange-dark"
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
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* TODO_REAL_CONTENT markers */}
          <div className="mt-16 mx-auto max-w-3xl rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-sm font-semibold text-charcoal">
              Revision policy
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              TODO_REAL_CONTENT — Add revision policy details.
            </p>
            <h3 className="mt-4 text-sm font-semibold text-charcoal">
              Payment methods
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              TODO_REAL_CONTENT — Add accepted payment methods.
            </p>
          </div>
        </div>
      </section>

      <FAQSection
        items={[
          {
            question: "Can I get a custom quote?",
            answer:
              "Yes. Every project starts with a free discovery call where we scope the work and give you a fixed quote.",
          },
          {
            question: "What if the scope changes mid-project?",
            answer:
              "We handle scope changes with a simple change order — we'll quote the extra work separately so there are no surprises.",
          },
          {
            question: "Do you offer discounts for ongoing work?",
            answer:
              "Yes. Monthly retainers and multi-project agreements come with better rates. Let's talk about what works for you.",
          },
        ]}
      />

      <CTASection
        title="Ready to get started?"
        subtitle="Book a free strategy call and we'll put together a custom quote."
      />
    </>
  );
}
