import { pageMetadata } from "@/lib/seo/metadata";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Software for agencies (white-label)",
  description:
    "A software partner for US agencies with 2 to 25 people. Build client tools and AI assistants under your brand, on fixed-scope projects.",
  path: "/for-agencies",
});

const points = [
  {
    title: "Your brand, our build",
    text: "Your agency presents the work to clients. We build the tool and stay out of the client conversation unless you want us there.",
  },
  {
    title: "Fixed scope and milestone payments",
    text: "Each project has a written scope and payments by milestone, so you can quote clients with confidence.",
  },
  {
    title: "Weekly demos",
    text: "You see working software every week and can change direction early.",
  },
  {
    title: "Code ownership",
    text: "The client owns 100% of the code. We sign an NDA for every engagement.",
  },
];

export default function ForAgenciesPage() {
  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-dark">For agencies</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
            Add custom software to your agency&apos;s services without hiring developers.
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            We work with US agencies of 2 to 25 people. You bring the client. We build the chatbot,
            automation or web app behind it, on a fixed scope.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {points.map((point) => (
              <div key={point.title} className="rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-charcoal">{point.title}</h2>
                <p className="mt-2 text-gray-600">{point.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-gray-50 p-6">
            <h2 className="text-lg font-semibold text-charcoal">White-label terms</h2>
            <p className="mt-2 text-gray-600">
              TODO_REAL_CONTENT: pricing for white-label work, how your brand appears in
              deliverables, and the partner agreement. These terms need to be confirmed before
              this page is shared with agencies.
            </p>
          </div>
        </div>
      </section>
      <CTASection
        title="Talk to us about a client project"
        subtitle="Book a free strategy call with the Software & AI team."
      />
    </>
  );
}
