// The addresses of pages built from content, kept free of icons and images so the
// proxy (src/proxy.ts) stays tiny. A unit test checks they match the content files.

export const serviceSlugs = [
  "custom-websites",
  "website-redesign",
  "e-commerce",
  "web-applications",
  "automation-integrations",
  "maintenance-support",
] as const;

export const projectSlugs: readonly string[] = ["cafe-nogal", "lirio-hair-studio", "teamvory"];

/** Top-level pages (canonical, English). Anything else is "not found". */
export const pagePaths = ["", "services", "our-work", "about", "contact", "privacy", "terms"] as const;

/** Where the proxy sends unknown addresses (src/app/[lang]/[...missing]/page.tsx). */
export const notFoundSegment = "__not-found";
