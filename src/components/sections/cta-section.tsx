import Link from "next/link";

interface CTASectionProps {
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function CTASection({
  title,
  subtitle,
  ctaLabel = "Book a free strategy call",
  ctaHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="bg-charcoal py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
          {subtitle}
        </p>
        <div className="mt-8">
          <Link
            href={ctaHref}
            data-track-event="cta_click"
            data-track-location="section_cta"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-orange-dark px-8 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
