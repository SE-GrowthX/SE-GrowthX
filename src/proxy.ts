import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { loadRedirects } from "@/lib/redirects/lookup";

export default async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // The admin area keeps its own session handling.
  if (pathname.startsWith("/admin")) {
    return await updateSession(request);
  }

  const redirects = await loadRedirects();
  const rule = redirects.get(pathname) ?? redirects.get(pathname.replace(/\/$/, ""));
  if (rule) {
    return NextResponse.redirect(new URL(rule.destination + search, request.url), rule.status_code);
  }

  return NextResponse.next();
}

export const config = {
  // Skip Next.js assets and common static files.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|opengraph-image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)",
  ],
};
