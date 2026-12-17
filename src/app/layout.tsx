import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { CONSENT_BOOTSTRAP_SCRIPT } from "@/lib/consent/bootstrap-script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SE GrowthX — AI Agents & Custom Software for US Businesses",
    template: "%s | SE GrowthX",
  },
  description:
    "We design and build AI chatbots, workflow automations and SaaS products for US businesses. Fixed-scope projects from $1,500. Weekly demos. You own the code.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://segrowthx.com"
  ),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Script id="consent-default" strategy="beforeInteractive">
          {CONSENT_BOOTSTRAP_SCRIPT}
        </Script>
        {children}
      </body>
    </html>
  );
}
