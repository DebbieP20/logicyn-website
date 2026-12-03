import { type NextRequest, NextResponse } from "next/server";
import { notFoundSegment, pagePaths, projectSlugs, serviceSlugs } from "@/content/slugs";
import { defaultLocale } from "@/i18n/config";
import { localizePath, parsePath } from "@/i18n/routes";

// Every page lives under src/app/[lang]/. Visitors see clean addresses: English without a
// prefix (/services), Spanish under /es with Spanish words (/es/servicios). This proxy maps
// what the visitor typed to the page that answers it.
//
// Unknown addresses go to one prebuilt not-found page, so they get a real 404 status.
// (A page that discovers a bad address itself is too late: Cache Components has already
// started the response with a 200.)

export const config = {
  // Everything except Next.js internals and files with an extension (images, icons, robots.txt…).
  matcher: ["/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)"],
};

const known: Record<string, readonly string[]> = { services: serviceSlugs, "our-work": projectSlugs };

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // /en/… is the same as the address without a prefix: send people to the clean one.
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const { locale, canonicalPath } = parsePath(pathname);

  // An English word inside a Spanish address (/es/services): send to the Spanish one.
  if (locale !== defaultLocale) {
    const proper = localizePath(locale, canonicalPath);
    if (proper !== pathname.replace(/\/$/, "")) {
      const url = request.nextUrl.clone();
      url.pathname = proper;
      return NextResponse.redirect(url, 308);
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = exists(canonicalPath)
    ? `/${locale}${canonicalPath === "/" ? "" : canonicalPath}`
    : `/${locale}/${notFoundSegment}`;
  return NextResponse.rewrite(url);
}

/** Whether a page answers this canonical path ("/", "/about", "/services/website-redesign"…). */
function exists(canonicalPath: string) {
  const [section = "", slug, extra] = canonicalPath.split("/").filter(Boolean);
  if (!(pagePaths as readonly string[]).includes(section)) return false;
  if (slug === undefined) return true;
  return extra === undefined && (known[section]?.includes(slug) ?? false);
}
