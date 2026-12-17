import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { loadMarkdownCollection } from "@/lib/content/markdown";
import { listPublishedWork } from "@/lib/work/data";

// Public pages only. Excluded on purpose: /admin (noindex), /thank-you (noindex)
// and /404. Case study and product detail pages get added once their routes exist.
const ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/services/ai-agents", priority: 0.9 },
  { path: "/services/automation", priority: 0.8 },
  { path: "/services/web-saas", priority: 0.8 },
  { path: "/creative", priority: 0.8 },
  { path: "/creative/design", priority: 0.7 },
  { path: "/creative/video", priority: 0.7 },
  { path: "/creative/marketing", priority: 0.7 },
  { path: "/work", priority: 0.8 },
  { path: "/products", priority: 0.6 },
  { path: "/about", priority: 0.7 },
  { path: "/pricing", priority: 0.8 },
  { path: "/contact", priority: 0.9 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/accessibility", priority: 0.3 },
  { path: "/for-agencies", priority: 0.8 },
  { path: "/for-saas", priority: 0.8 },
  { path: "/industries", priority: 0.7 },
  { path: "/insights", priority: 0.7 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const industries = await loadMarkdownCollection<{ draft?: boolean }>("industries");
  const posts = await loadMarkdownCollection<{ draft?: boolean }>("blog");

  // If the database is unreachable at build time, the sitemap still builds without work items.
  const work = await listPublishedWork().catch(() => []);

  const paths = [
    ...ROUTES.map((route) => route.path),
    ...work.map((item) => `/work/${item.slug}`),
    ...industries.map((item) => `/industries/${item.slug}`),
    ...posts.map((post) => `/insights/${post.slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
  }));
}
