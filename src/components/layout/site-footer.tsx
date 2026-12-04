import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { getServices } from "@/content/services";
import { getDictionary } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/routes";
import { site } from "@/lib/site";

/** The year for the copyright line, worked out at most once a day. */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  const { t, locale } = await getDictionary();
  const href = (path: string) => localizePath(locale, path);
  const { email, phone, showServiceArea, social } = site.contact;
  const linkClass = "text-sm text-ivory/75 transition-colors hover:text-white";

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
        <div>
          <Link href={href("/")} aria-label={t.nav.homeLink} className="inline-block">
            <Image src="/brand/logicyn-logo-light.png" alt={site.name} width={1376} height={393} className="h-auto w-56" />
          </Link>
          <p className="mt-5 max-w-xs text-sm text-ivory/75">{t.meta.description}</p>
        </div>

        <FooterColumn title={t.footer.company}>
          {site.nav.map((item) => (
            <li key={item.path}>
              <Link href={href(item.path)} className={linkClass}>
                {t.nav[item.key]}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.services}>
          {getServices(locale).map((s) => (
            <li key={s.slug}>
              <Link href={href(`/services/${s.slug}`)} className={linkClass}>
                {s.shortTitle}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.contact}>
          <li>
            <Link href={href(site.ctaPath)} className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              {t.nav.cta} →
            </Link>
          </li>
          {email && (
            <li className="flex items-center gap-2">
              <MailIcon className="size-4 text-sage-light" aria-hidden />
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
            </li>
          )}
          {phone && (
            <li className="flex items-center gap-2">
              <PhoneIcon className="size-4 text-sage-light" aria-hidden />
              <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={linkClass}>
                {phone}
              </a>
            </li>
          )}
          {showServiceArea && (
            <li className="flex items-start gap-2 text-sm text-ivory/75">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-sage-light" aria-hidden />
              {t.footer.serviceArea}
            </li>
          )}
          {social.map((s) => (
            <li key={s.href}>
              <a href={s.href} className={linkClass} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </FooterColumn>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-ivory/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {site.name}. <span className="italic">{t.meta.tagline}</span>
          </p>
          <ul className="flex gap-5">
            <li>
              <Link href={href("/privacy")} className="hover:text-white">
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <Link href={href("/terms")} className="hover:text-white">
                {t.footer.terms}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-bold tracking-wide text-white uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}
