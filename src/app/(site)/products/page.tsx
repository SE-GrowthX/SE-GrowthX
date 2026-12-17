import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { CTASection } from "@/components/sections/cta-section";

export const metadata = pageMetadata({
  title: "Products",
  description: "Our own products — tools and platforms built by SE GrowthX. Live, beta, and coming soon.",
  path: "/products",
});

const statusColors: Record<string, string> = {
  Live: "bg-green-100 text-green-800",
  Beta: "bg-yellow-100 text-yellow-800",
  "Coming soon": "bg-gray-100 text-gray-600",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              Products
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Tools and platforms we build and maintain. Some are live, some are
              in beta, and some are coming soon.
            </p>
          </div>

          {/* TODO_REAL_CONTENT — Replace with real products */}
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Product placeholder 1",
                description: "TODO_REAL_CONTENT — Replace with real product.",
                status: "Coming soon",
              },
              {
                name: "Product placeholder 2",
                description: "TODO_REAL_CONTENT — Replace with real product.",
                status: "Coming soon",
              },
              {
                name: "Product placeholder 3",
                description: "TODO_REAL_CONTENT — Replace with real product.",
                status: "Coming soon",
              },
            ].map((product) => (
              <div
                key={product.name}
                className="rounded-xl border border-gray-200 bg-white p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-lg bg-gray-200" />
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[product.status]}`}
                  >
                    {product.status}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-charcoal">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {product.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-12 text-center text-sm text-gray-500">
            Want early access?{" "}
            <Link
              href="/contact"
              className="font-medium text-orange-dark hover:text-orange-hover"
            >
              Get in touch
            </Link>{" "}
            and we&apos;ll add you to the waitlist.
          </p>
        </div>
      </section>

      <CTASection
        title="Building something of your own?"
        subtitle="We build custom products too. Book a call to discuss your idea."
      />
    </>
  );
}
