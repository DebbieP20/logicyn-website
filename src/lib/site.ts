// Everything about the business that may change without touching page code.

export const site = {
  name: "LOGICYN Digital Solutions",
  shortName: "LOGICYN",
  tagline: "Digital Solutions. Moving Business Forward.",
  description:
    "Custom websites and digital solutions that help businesses build their online presence, work smarter, and grow.",
  // The live address. Until a domain is bought this is the Vercel address.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  nav: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/our-work", label: "Our Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  cta: { href: "/contact", label: "Start a Project" },

  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms" },
  ],

  // Public contact details (technical plan, section 8). Anything left empty is simply not shown.
  contact: {
    email: null as string | null,
    phone: null as string | null,
    serviceArea: "Serving businesses across the United States" as string | null,
    social: [] as { label: string; href: string }[],
  },
} as const;
