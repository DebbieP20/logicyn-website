import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/routes";
import { allowIndexing } from "@/lib/indexing";
import { site } from "@/lib/site";
import "../globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | ${t.meta.tagline}`, template: `%s | ${site.shortName}` },
    description: t.meta.description,
    // Hidden from search engines until launch (src/lib/indexing.ts).
    robots: allowIndexing() ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { t, locale } = await getDictionary();
  const nav = site.nav.map((item) => ({ path: item.path, href: localizePath(locale, item.path), label: t.nav[item.key] }));

  return (
    <html lang={locale} className={manrope.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-forest px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t.nav.skip}
        </a>
        <SiteHeader
          locale={locale}
          nav={nav}
          cta={{ href: localizePath(locale, site.ctaPath), label: t.nav.cta }}
          text={{
            main: t.nav.main,
            openMenu: t.nav.openMenu,
            closeMenu: t.nav.closeMenu,
            homeLink: t.nav.homeLink,
            language: t.nav.language,
          }}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <OrganizationData description={t.meta.description} locale={locale} />
        {/* Visitor statistics without cookies or personal data (technical plan, decision 6).
            Only on Vercel, which serves the statistics script. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}

/** Who the business is, in the format search engines read (schema.org). Only facts. */
function OrganizationData({ description, locale }: { description: string; locale: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/logicyn-logo.png`,
    image: `${site.url}/og/logicyn.png`,
    description,
    slogan: "Digital Solutions. Moving Business Forward.",
    areaServed: { "@type": "Country", name: "United States" },
    knowsLanguage: ["en", "es"],
    inLanguage: locale,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.social.length ? { sameAs: site.contact.social.map((s) => s.href) } : {}),
  };
  return (
    <script
      type="application/ld+json"
      // Built from our own constants; "<" is escaped so nothing can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
