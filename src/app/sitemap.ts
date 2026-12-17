import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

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
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority }) => ({
    url: new URL(path, siteConfig.url).toString(),
    priority,
  }));
}
