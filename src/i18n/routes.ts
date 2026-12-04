import { type Locale, defaultLocale, isLocale } from "@/i18n/config";

// English ("en") is the canonical form and the default language, so it has no translations here.

// Pages have one "canonical" address in code (the English one, e.g. /services/website-redesign)
// and a translated address per language (/es/servicios/rediseno-web). This file converts
// between them. It has no imports from React or Next.js, so the proxy, server and browser
// code can all use it.

/** Translated words for each part of an address, per language (English is the canonical form). */
const segments: Record<Exclude<Locale, "en">, Record<string, string>> = {
  es: {
    services: "servicios",
    "our-work": "nuestro-trabajo",
    about: "nosotros",
    contact: "contacto",
    privacy: "privacidad",
    terms: "terminos",
    // Services
    "custom-websites": "sitios-web-a-medida",
    "website-redesign": "rediseno-web",
    "e-commerce": "tiendas-en-linea",
    "web-applications": "aplicaciones-web",
    "automation-integrations": "automatizacion",
    "maintenance-support": "mantenimiento-y-soporte",
  },
};

const reverse: Record<Exclude<Locale, "en">, Record<string, string>> = {
  es: Object.fromEntries(Object.entries(segments.es).map(([en, es]) => [es, en])),
};

function split(path: string) {
  return path.split("/").filter(Boolean);
}

/** "/services/website-redesign" → "/es/servicios/rediseno-web" (or unchanged for English). */
export function localizePath(locale: Locale, canonicalPath: string): string {
  const [path, hash] = canonicalPath.split("#");
  const [pathname, query] = path.split("?");
  let out = pathname || "/";
  if (locale !== "en") {
    const words = split(pathname).map((s) => segments[locale][s] ?? s);
    out = `/${locale}${words.length ? `/${words.join("/")}` : ""}`;
  }
  return out + (query ? `?${query}` : "") + (hash ? `#${hash}` : "");
}

/**
 * What an address means: its language and its canonical (English) path. Accepts the
 * visitor's address (/es/servicios) and the internal one the proxy rewrites it to
 * (/en/services, /es/services), which is what pages see while they're being prepared.
 */
export function parsePath(pathname: string): { locale: Locale; canonicalPath: string } {
  const parts = split(pathname);
  if (parts[0] === defaultLocale) return { locale: defaultLocale, canonicalPath: `/${parts.slice(1).join("/")}` };
  if (parts[0] && isLocale(parts[0]) && parts[0] !== defaultLocale) {
    const locale = parts[0] as Exclude<Locale, "en">;
    const words = parts.slice(1).map((s) => reverse[locale][s] ?? s);
    return { locale, canonicalPath: `/${words.join("/")}` };
  }
  return { locale: defaultLocale, canonicalPath: `/${parts.join("/")}` };
}

/** The same page in another language. */
export function switchLocale(pathname: string, to: Locale): string {
  return localizePath(to, parsePath(pathname).canonicalPath);
}
