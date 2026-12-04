// Search engines may list the site only once it's officially launched (technical plan, M7):
// set SITE_LAUNCHED=true in Vercel's Production settings. Previews are never listed.
export function allowIndexing(): boolean {
  return process.env.VERCEL_ENV === "production" && process.env.SITE_LAUNCHED === "true";
}
