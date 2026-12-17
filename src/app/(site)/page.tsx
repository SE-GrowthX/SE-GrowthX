import Link from "next/link";
import { pageMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSteps } from "@/components/sections/process-steps";
import { FAQSection } from "@/components/sections/faq-section";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "AI agents and custom software for US businesses",
  description:
    "We design and build AI chatbots, workflow automations and SaaS products for US businesses. Fixed-scope projects from $1,500. Weekly demos. You own the code.",
  path: "/",
});

const problems = [
  {
    title: "Drowning in manual work",
    description:
      "Your team spends hours on tasks that software could handle in seconds.",
    icon: "⏱",
  },
  {
    title: "Off-the-shelf tools don't fit",
    description:
      "Generic SaaS products force you to change your workflow instead of adapting to it.",
    icon: "🔧",
  },
  {
    title: "Past agencies over-promised",
    description:
      "You've been burned by vague scopes, missed deadlines, and code you don't own.",
    icon: "⚠",
  },
];

const services = [
  {
    title: "AI Agents & Chatbots",
    description:
      "Intelligent assistants that answer questions, qualify leads, and automate customer interactions.",
    href: "/services/ai-agents",
  },
  {
    title: "Workflow Automation",
    description:
      "Connect your tools. Automate your processes. CRM, lead routing, document workflows — hands-free.",
    href: "/services/automation",
  },
  {
    title: "Web & SaaS Development",
    description:
      "MVPs, dashboards, and custom web apps. From idea to launch in weeks, not months.",
    href: "/services/web-saas",
  },
];

const whyUs = [
  {
    title: "US-hour overlap",
    description:
      "We work your hours. Real-time Slack and Zoom, not async-only.",
  },
  {
    title: "Fixed price",
    description:
      "No hourly surprises. You know the cost before we start.",
  },
  {
    title: "You own the code",
    description:
      "100% IP ownership. Your repo, your servers, your code.",
  },
  {
    title: "NDA included",
    description: "Confidentiality is standard, not an add-on.",
  },
];

const processSteps = [
  {
    title: "Discovery call",
    description: "We learn your problem, goals, and budget.",
  },
  {
    title: "Scoped proposal",
    description:
      "Fixed price, clear deliverables, milestone payments.",
  },
  {
    title: "Build with weekly demos",
    description:
      "You see progress every week, not just at the end.",
  },
  {
    title: "Launch & support",
    description:
      "We deploy, train your team, and stick around.",
  },
];

const faqItems = [
  {
    question: "How much do projects cost?",
    answer:
      "Fixed-scope projects start at $1,500. MVPs and larger builds are scoped individually. We'll give you a clear quote after the discovery call.",
  },
  {
    question: "What time zone do you work in?",
    answer:
      "We're in Chattogram, Bangladesh (GMT+6) but overlap with US Eastern hours. We're available on Slack and Zoom during your workday.",
  },
  {
    question: "How do payments work?",
    answer:
      "Milestone-based payments. You pay as we deliver, not all upfront. We accept wire transfer and major payment methods.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. 100% IP ownership from day one. We work in your GitHub repo.",
  },
  {
    question: "What's your tech stack?",
    answer:
      "Next.js, React, TypeScript, Node.js, Python, Supabase, PostgreSQL, n8n, OpenAI/Anthropic APIs — we pick what fits your project.",
  },
  {
    question: "Can you sign an NDA?",
    answer: "Yes. NDA is included in every project by default.",
  },
];

export default function Home() {
  return (
    <>
      <PageHero
        headline="AI agents and custom software that actually ship."
        subtitle="We design and build AI chatbots, workflow automations and SaaS products for US businesses. Fixed-scope projects from $1,500. Weekly demos. You own the code."
        primaryCta={{ label: "Book a free strategy call", href: "/contact" }}
        secondaryCta={{ label: "See our work", href: "/work" }}
      />

      {/* Trust bar */}
      <section className="border-y bg-gray-50 py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 sm:px-6 lg:px-8">
          {/* TODO_REAL_CONTENT — Only real ratings, badges, or project counts. No invented numbers. */}
          <p>Trusted by US businesses across agencies, SaaS, and e-commerce.</p>
        </div>
      </section>

      {/* Problems we solve */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Problems we solve
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {problems.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-8"
              >
                <span className="text-3xl" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              What we build
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              End-to-end AI and software development for businesses that want to
              move fast.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {services.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-gray-200 bg-white p-8 transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-charcoal group-hover:text-orange-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-orange-dark">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-600">
            Also explore our{" "}
            <Link
              href="/creative"
              className="font-medium text-orange-dark hover:text-orange-hover"
            >
              Creative Studio
            </Link>{" "}
            for design, video, and marketing.
          </p>
        </div>
      </section>

      {/* Featured work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Featured work
          </h2>
          {/* TODO_REAL_CONTENT — 2–3 real case studies or demo builds (tagged "Demo build" if not client work) */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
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
                    Replace with real case study or demo build.
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/work"
              className="text-sm font-medium text-orange-dark hover:text-orange-hover"
            >
              View all work →
            </Link>
          </div>
        </div>
      </section>

      {/* How we work */}
      <ProcessSteps steps={processSteps} />

      {/* Testimonials */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            What our clients say
          </h2>
          {/* TODO_REAL_CONTENT — Real testimonials only, with written permission. */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 bg-white p-8"
              >
                <p className="text-sm italic leading-relaxed text-gray-600">
                  &quot;TODO_REAL_CONTENT — Real testimonial with
                  permission.&quot;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gray-200" />
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      TODO_REAL_CONTENT
                    </p>
                    <p className="text-xs text-gray-500">
                      Title, Company
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why SE GrowthX */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
            Why SE GrowthX
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection items={faqItems} />

      {/* Final CTA */}
      <CTASection
        title="Ready to automate the busywork?"
        subtitle="Book a free 30-minute strategy call. We'll map out what AI and automation can do for your business."
      />
    </>
  );
}
