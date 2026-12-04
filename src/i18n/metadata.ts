import type { Metadata } from "next";
import { type Locale, locales } from "@/i18n/config";
import { localizePath } from "@/i18n/routes";

/**
 * Title, description and the links between language versions of a page, so search
 * engines show each visitor the right language.
 */
export function pageMetadata(
  locale: Locale,
  canonicalPath: string,
  { title, description }: { title?: string; description: string },
): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: localizePath(locale, canonicalPath),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localizePath(l, canonicalPath)])),
        "x-default": localizePath("en", canonicalPath),
      },
    },
    openGraph: {
      type: "website",
      siteName: "LOGICYN Digital Solutions",
      locale: locale === "es" ? "es_US" : "en_US",
      url: localizePath(locale, canonicalPath),
      ...(title ? { title } : {}),
      description,
      images: [{ url: "/og/logicyn.png", width: 1200, height: 630, alt: "LOGICYN Digital Solutions" }],
    },
    twitter: { card: "summary_large_image", images: ["/og/logicyn.png"] },
  };
}
