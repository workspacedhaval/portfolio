import { NextResponse, type NextRequest } from "next/server";
import { getProjectBySlug } from "@/lib/projects";

/**
 * Gives unknown project URLs a real 404 status. With Cache Components the page shell is sent
 * with a 200 before `notFound()` in the page can run, so the slug is checked here first.
 * The rewrite target matches no route, so Next.js serves `app/not-found.tsx`.
 */
export function proxy(request: NextRequest) {
  // Prefetches can arrive as "/projects/<slug>.segments/<file>".
  const slug = request.nextUrl.pathname.split("/")[2]?.replace(/\.segments$/, "") ?? "";
  if (getProjectBySlug(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/not-found", request.url));
}

export const config = { matcher: "/projects/:slug" };
