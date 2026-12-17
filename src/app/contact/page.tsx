import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with SE GrowthX. Book a free strategy call or send us a message.",
};

const calLinks = [
  { team: "Software & AI", link: siteConfig.cal.softwareAi },
  { team: "Graphic Design", link: siteConfig.cal.design },
  { team: "Video Editing", link: siteConfig.cal.video },
  { team: "Digital Marketing", link: siteConfig.cal.marketing },
];

export default function ContactPage() {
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
            {/* Query form placeholder */}
            <div>
              <h2 className="text-xl font-semibold text-charcoal">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                We&apos;ll get back to you within one business day.
              </p>

              {/* Form will be built in Phase 6 (Turnstile, validation, notifications) */}
              <form className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Full name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-charcoal placeholder:text-gray-400 focus:border-orange focus:ring-1 focus:ring-orange"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Work email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-charcoal placeholder:text-gray-400 focus:border-orange focus:ring-1 focus:ring-orange"
                    placeholder="jane@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Company / website
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-charcoal placeholder:text-gray-400 focus:border-orange focus:ring-1 focus:ring-orange"
                    placeholder="company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-charcoal"
                  >
                    What do you need? <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-charcoal focus:border-orange focus:ring-1 focus:ring-orange"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option value="ai-agent">AI agent / chatbot</option>
                    <option value="automation">Workflow automation</option>
                    <option value="web-saas">Web / SaaS development</option>
                    <option value="design">Graphic design</option>
                    <option value="video">Video editing</option>
                    <option value="marketing">Digital marketing</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Budget range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-charcoal focus:border-orange focus:ring-1 focus:ring-orange"
                    defaultValue=""
                  >
                    <option value="">Prefer not to say</option>
                    <option value="under-2k">Under $2,000</option>
                    <option value="2k-5k">$2,000 – $5,000</option>
                    <option value="5k-15k">$5,000 – $15,000</option>
                    <option value="15k-plus">$15,000+</option>
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="details"
                    className="block text-sm font-medium text-charcoal"
                  >
                    Project details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    required
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-charcoal placeholder:text-gray-400 focus:border-orange focus:ring-1 focus:ring-orange"
                    placeholder="Tell us about your project, goals, and timeline."
                  />
                </div>

                {/* Turnstile + honeypot + hidden UTM fields added in Phase 6 */}
                <button
                  type="submit"
                  disabled
                  className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-orange px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover disabled:opacity-50"
                >
                  Send message
                </button>
                <p className="text-xs text-gray-500">
                  Form submission will be enabled in Phase 6 (Turnstile,
                  validation, notifications).
                </p>
              </form>
            </div>

            {/* Contact info + booking */}
            <div>
              <h2 className="text-xl font-semibold text-charcoal">
                Book a call
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Pick the team you want to talk to — each has its own calendar.
              </p>
              <div className="mt-8 space-y-4">
                {calLinks.map((item) => (
                  <div
                    key={item.team}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                  >
                    <span className="text-sm font-medium text-charcoal">
                      {item.team}
                    </span>
                    <Link
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-orange px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-hover"
                    >
                      Book a call
                    </Link>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <h2 className="text-xl font-semibold text-charcoal">
                  Other ways to reach us
                </h2>
                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-sm text-orange hover:text-orange-hover"
                      >
                        {siteConfig.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Phone</dt>
                    <dd className="text-sm text-charcoal">
                      {siteConfig.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Address
                    </dt>
                    <dd className="text-sm text-charcoal">
                      {siteConfig.address}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Hours
                    </dt>
                    <dd className="text-sm text-charcoal">
                      Monday – Friday, 9 AM – 6 PM ET (US Eastern)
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
