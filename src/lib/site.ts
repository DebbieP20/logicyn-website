// Everything about the business that may change without touching page code.

export const site = {
  name: "LOGICYN Digital Solutions",
  shortName: "LOGICYN",
  tagline: "Digital Solutions. Moving Business Forward.",
  description:
    "Custom websites and digital solutions that help businesses build their online presence, work smarter, and grow.",
  // The live address. Until a domain is bought this is the Vercel address.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
