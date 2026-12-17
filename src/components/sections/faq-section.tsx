"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title?: string;
  items: FAQItem[];
}

export function FAQSection({
  title = "Frequently asked questions",
  items,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
          {title}
        </h2>
        <dl className="mt-12 space-y-0 divide-y divide-gray-200">
          {items.map((item, i) => (
            <div key={i} className="py-6">
              <dt>
                <button
                  type="button"
                  className="flex w-full items-start justify-between text-left"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                >
                  <span className="text-base font-semibold text-charcoal">
                    {item.question}
                  </span>
                  <span className="ml-6 flex h-7 shrink-0 items-center">
                    <svg
                      className={`h-5 w-5 text-gray-400 transition-transform ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </span>
                </button>
              </dt>
              {openIndex === i && (
                <dd className="mt-3 text-base leading-relaxed text-gray-600">
                  {item.answer}
                </dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
