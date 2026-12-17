import { pageMetadata } from "@/lib/seo/metadata";
import { ProcessSteps } from "@/components/sections/process-steps";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "About",
  description: "SE GrowthX is a technology and creative services team in Chattogram, Bangladesh. We build AI agents, software, and creative content for US businesses.",
  path: "/about",
});

const values = [
  {
    title: "Ship, don't slide-deck",
    description:
      "We deliver working software, not 50-page proposals. Weekly demos, not monthly status calls.",
  },
  {
    title: "Honest by default",
    description:
      "We tell you what AI can and can't do. We flag risks early. No hype, no hidden fees.",
  },
  {
    title: "Own your work",
    description:
      "You own 100% of the code, designs, and data we create. NDA included.",
  },
  {
    title: "Low risk",
    description:
      "Fixed-scope pricing, milestone payments, and clear deliverables before work begins.",
  },
  {
    title: "Outcome first",
    description:
      "We measure success by your business results, not by lines of code or hours logged.",
  },
];

const teams = [
  {
    name: "Software & AI",
    description:
      "AI chatbots, workflow automation, custom web apps, and SaaS products.",
  },
  {
    name: "Graphic Design",
    description:
      "Branding, social media graphics, presentations, and print design.",
  },
  {
    name: "Video Editing",
    description:
      "Social reels, YouTube edits, motion graphics, and brand videos.",
  },
  {
    name: "Digital Marketing",
    description: "SEO, paid ads, social media management, and email marketing.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            We build software and creative content that helps US businesses
            grow.
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            SE GrowthX is a technology and creative services team based in
            Chattogram, Bangladesh. We work US hours so you get real-time
            collaboration without the US price tag.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">Our story</h2>
          {/* TODO_REAL_CONTENT — Real founding story */}
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            TODO_REAL_CONTENT — Add real founding story, how the team came
            together, and what motivated starting SE GrowthX.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">Mission</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            Help small US businesses use AI and technology to do more with less —
            without the enterprise price tag or the agency runaround.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-charcoal">
            What we believe
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item) => (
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

      {/* Teams */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-charcoal">
            Our teams
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {teams.map((team) => (
              <div
                key={team.name}
                className="rounded-xl border border-gray-200 bg-white p-8"
              >
                <h3 className="text-lg font-semibold text-charcoal">
                  {team.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {team.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team members */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-charcoal">
            Meet the team
          </h2>
          {/* TODO_REAL_CONTENT — Real team members with photos, roles, LinkedIn */}
          <p className="mt-4 text-center text-sm text-gray-500">
            TODO_REAL_CONTENT — Add real team members grouped by team.
          </p>
        </div>
      </section>

      {/* How we work */}
      <ProcessSteps
        steps={[
          {
            title: "Discovery call",
            description:
              "We learn about your problem, goals, and budget.",
          },
          {
            title: "Scoped proposal",
            description:
              "Fixed price, clear deliverables, timeline, and milestones.",
          },
          {
            title: "Build with weekly demos",
            description:
              "You see progress every week and give feedback in real time.",
          },
          {
            title: "Launch & support",
            description:
              "We deploy, train your team, and provide ongoing support.",
          },
        ]}
      />

      {/* Location */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-charcoal">Where we are</h2>
          <p className="mt-4 text-base text-gray-600">
            Chattogram, Bangladesh — available during US business hours (Eastern
            and Central time overlap).
          </p>
          <p className="mt-2 text-sm text-gray-500">
            6/G, South Khulshi, Zakir Hossain Society Road 4, Khulshi-4225,
            Chattogram, Bangladesh
          </p>
        </div>
      </section>

      <CTASection
        title="Want to work with us?"
        subtitle="Book a free strategy call — no commitment, no sales pitch."
      />
    </>
  );
}
