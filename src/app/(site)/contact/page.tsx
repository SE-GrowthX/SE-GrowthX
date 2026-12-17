import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with SE GrowthX. Book a free strategy call or send us a message.",
  path: "/contact",
});

const calLinks = [
  { team: "Software & AI", link: siteConfig.cal.softwareAi },
  { team: "Graphic Design", link: siteConfig.cal.design },
  { team: "Video Editing", link: siteConfig.cal.video },
  { team: "Digital Marketing", link: siteConfig.cal.marketing },
];

const SERVICE_PRESELECT: Record<string, string> = {
  "ai-agents": "ai_chatbot",
  "ai_chatbot": "ai_chatbot",
  automation: "automation",
  "web-saas": "web_saas",
  "web_saas": "web_saas",
  design: "design",
  video: "video",
  marketing: "marketing",
};

export const instant = false;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const defaultService = service ? SERVICE_PRESELECT[service] : undefined;

  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              Let&apos;s talk
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Book a free strategy call or send us a message. We respond within
              one business day.
            </p>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-charcoal">Send us a message</h2>
              <p className="mt-2 text-sm text-gray-500">
                We&apos;ll get back to you within one business day.
              </p>
              <ContactForm
                defaultService={defaultService}
                turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""}
              />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-charcoal">Book a call</h2>
              <p className="mt-2 text-sm text-gray-500">
                Pick the team you want to talk to. Each has its own calendar.
              </p>
              <div className="mt-8 space-y-4">
                {calLinks.map((item) => (
                  <div
                    key={item.team}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                  >
                    <span className="text-sm font-medium text-charcoal">{item.team}</span>
                    {item.link ? (
                      <Link
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-event="cta_click"
                        data-track-location={`contact_cal_${item.team.toLowerCase().replace(/\W+/g, "_")}`}
                        className="rounded-lg bg-orange-dark px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-hover"
                      >
                        Book a call
                      </Link>
                    ) : (
                      <span className="text-xs text-gray-500">Calendar coming soon</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <h2 className="text-xl font-semibold text-charcoal">Other ways to reach us</h2>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        data-track-event="contact_click"
                        data-track-location="contact_email"
                        className="text-sm text-orange-dark hover:text-orange-hover"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Phone</dt>
                    <dd className="text-sm text-charcoal">{siteConfig.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Address</dt>
                    <dd className="text-sm text-charcoal">{siteConfig.address}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Availability</dt>
                    <dd className="text-sm text-charcoal">
                      Based in Chattogram, Bangladesh. We schedule calls with US business hours in mind.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
