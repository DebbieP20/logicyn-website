import { type NextRequest, NextResponse } from "next/server";
import { projectSlugs, serviceSlugs } from "@/content/slugs";

// Unknown /services/… and /our-work/… addresses get a real 404 status. The pages
// themselves would show the not-found page too, but by then the response has already
// started with a 200 (Cache Components streams the page shell first).
export const config = { matcher: ["/services/:slug", "/our-work/:slug"] };

const known: Record<string, readonly string[]> = { services: serviceSlugs, "our-work": projectSlugs };

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (known[section]?.includes(slug)) return NextResponse.next();
  // A path no page answers to: Next.js renders the not-found page with a 404 status.
  return NextResponse.rewrite(new URL("/__not-found", request.url));
}
