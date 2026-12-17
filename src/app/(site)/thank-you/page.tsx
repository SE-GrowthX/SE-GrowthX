import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { LeadConversion } from "@/components/tracking/lead-conversion";

export const metadata = pageMetadata({
  title: "Thank You",
  description: "Thank you for reaching out. We'll get back to you soon.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-white py-16">
      <LeadConversion />
      <div className="mx-auto max-w-lg px-4 text-center sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
          Thank you!
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          We got your message and will get back to you within one business day.
        </p>
        <p className="mt-6 text-sm text-gray-500">
          Want to get started sooner? Book a call with the right team:
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Link
            href={siteConfig.cal.softwareAi}
            target="_blank"
            rel="noopener noreferrer"
            data-track-event="cta_click"
            data-track-location="thank_you_software_ai"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-orange-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
          >
            Book a call — Software & AI
          </Link>
          <Link
            href={siteConfig.cal.design}
            target="_blank"
            rel="noopener noreferrer"
            data-track-event="cta_click"
            data-track-location="thank_you_creative"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 px-6 text-sm font-semibold text-charcoal transition-colors hover:bg-gray-50"
          >
            Book a call — Creative Studio
          </Link>
        </div>
        <div className="mt-8">
          <Link href="/" className="text-sm font-medium text-orange-dark hover:text-orange-hover">
            ← Back to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
