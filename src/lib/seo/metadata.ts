import type { Metadata } from "next";

const SITE_NAME = "SE GrowthX";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

// Builds per-page metadata: canonical URL, Open Graph and Twitter cards.
// The root layout's title template adds " | SE GrowthX" to <title>. Open Graph
// titles don't get that template, so the suffix is added here.
export function pageMetadata({ title, description, path, noindex = false }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
