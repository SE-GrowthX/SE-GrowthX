import { pageMetadata } from "@/lib/seo/metadata";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Software for SaaS startups",
  description:
    "MVP builds, internal dashboards and workflow automation for early-stage SaaS teams. Fixed scope, weekly demos and code you own.",
  path: "/for-saas",
});

const steps = [
  { title: "Scope call", text: "We agree on the first version: the one job the product must do." },
  { title: "Fixed-scope proposal", text: "A written scope, timeline and milestone payments." },
  { title: "Build with weekly demos", text: "You see working software every week and steer the next step." },
  { title: "Launch and handover", text: "You receive the full code and documentation. You own it from day one." },
];

export default function ForSaasPage() {
  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-dark">For SaaS startups</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Get a working MVP in front of users, without a large engineering team.
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            We build MVPs, internal dashboards and onboarding automation for early-stage SaaS teams.
            Fixed scope. Weekly demos. You own the code.
          </p>

          <ol className="mt-12 space-y-6">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-xl border border-gray-200 p-6">
                <span className="text-2xl font-bold text-orange-dark">{index + 1}</span>
                <div>
                  <h2 className="text-lg font-semibold text-charcoal">{step.title}</h2>
                  <p className="mt-2 text-gray-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CTASection
        title="Have an MVP in mind?"
        subtitle="Book a free strategy call. We will tell you what a fixed-scope first version would include."
      />
    </>
  );
}
