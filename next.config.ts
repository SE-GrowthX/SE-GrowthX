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

// Dev server and production builds use separate output folders, so running "next build"
// while "next dev" is running cannot overwrite the dev server files. Production keeps the
// standard ".next" folder that Vercel and the Dockerfile expect.
const nextConfig = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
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
