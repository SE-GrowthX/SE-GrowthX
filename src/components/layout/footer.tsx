import Link from "next/link";
import { Logo } from "./logo";
import { siteConfig } from "@/lib/site-config";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";

const services = [
  { label: "AI Agents & Chatbots", href: "/services/ai-agents" },
  { label: "Workflow Automation", href: "/services/automation" },
  { label: "Web & SaaS Development", href: "/services/web-saas" },
  { label: "Graphic Design", href: "/creative/design" },
  { label: "Video Editing", href: "/creative/video" },
  { label: "Digital Marketing", href: "/creative/marketing" },
];

const company = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
];

const CURRENT_YEAR = 2026;

export function Footer() {

  return (
    <footer className="border-t bg-charcoal text-gray-300" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4 [&_span]:text-white [&_svg_path:first-child]:fill-orange">
              <Logo variant="on-dark" />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              AI agents, workflow automations and custom software for US
              businesses. Fixed-scope projects. Weekly demos. You own the code.
            </p>
            <div className="mt-6 space-y-2 text-sm text-gray-400">
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  data-track-event="contact_click"
                  data-track-location="footer_email"
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  data-track-event="contact_click"
                  data-track-location="footer_phone"
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </p>
              <p className="text-gray-400">{siteConfig.location}</p>
              <p className="text-gray-400">US-hours availability</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton label="Cookie settings" />
              </li>
              <li>
                <CookieSettingsButton label="Do not sell or share my personal information" />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-700 pt-8 sm:flex-row">
          <p className="text-sm text-gray-400">
            &copy; {CURRENT_YEAR} SE GrowthX. All rights reserved.
          </p>
          <div className="flex gap-6">
            {siteConfig.social.linkedin && (
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 transition-colors hover:text-white"
                aria-label="LinkedIn"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
