import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Outreach domains send traffic to the main site. Each path is kept.
const MAIN_SITE = "https://segrowthx.com";
const OUTREACH_HOSTS = [
  "segrowthxtech.com",
  "www.segrowthxtech.com",
  "segrowthxstudio.com",
  "www.segrowthxstudio.com",
];

// Dev and production builds use separate output folders. Running "next build" while
// "next dev" is running overwrites the dev server output and causes constant page reloads.
const nextConfig = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next" : ".next-build",
  // Standalone output lets the Docker image run without the full node_modules tree.
  output: "standalone",
  cacheComponents: true,
  async redirects() {
    return OUTREACH_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: MAIN_SITE + "/:path*",
      permanent: true,
    }));
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
});

export default nextConfig;
