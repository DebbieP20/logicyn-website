// Everything about the business that may change without touching page code.
// Text shown on the site is in src/i18n/dictionaries/ (English and Spanish).

export const site = {
  name: "LOGICYN Digital Solutions",
  shortName: "LOGICYN",
  // The live address: NEXT_PUBLIC_SITE_URL once there's a domain, otherwise the address
  // Vercel gives the project (it sets VERCEL_PROJECT_PRODUCTION_URL on every build).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),

  /** Main menu: canonical (English) paths and the dictionary key for each label. */
  nav: [
    { path: "/", key: "home" },
    { path: "/services", key: "services" },
    { path: "/our-work", key: "work" },
    { path: "/about", key: "about" },
    { path: "/contact", key: "contact" },
  ] as const,
  ctaPath: "/contact",

  // Public contact details (technical plan, section 8). Anything left empty is simply not shown.
  contact: {
    email: null as string | null,
    phone: null as string | null,
    showServiceArea: true,
    social: [] as { label: string; href: string }[],
  },
} as const;
