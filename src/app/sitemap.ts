import type { MetadataRoute } from "next";
import { pagePaths, projectSlugs, serviceSlugs } from "@/content/slugs";
import { locales } from "@/i18n/config";
import { localizePath } from "@/i18n/routes";
import { site } from "@/lib/site";

/** Every page, in English, with its Spanish version listed alongside. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pagePaths.map((p) => `/${p}`),
    ...serviceSlugs.map((s) => `/services/${s}`),
    ...projectSlugs.map((s) => `/our-work/${s}`),
  ];
  return paths.map((path) => ({
    url: site.url + localizePath("en", path),
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, site.url + localizePath(l, path)])) },
    priority: path === "/" ? 1 : path === "/contact" || path === "/services" ? 0.8 : 0.6,
  }));
}
