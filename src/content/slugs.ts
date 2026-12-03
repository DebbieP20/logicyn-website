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

export const projectSlugs: readonly string[] = [];
