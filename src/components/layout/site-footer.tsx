import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import Image from "next/image";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/lib/site";

/** The year for the copyright line, worked out at most once a day. */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  const { email, phone, serviceArea, social } = site.contact;
  const linkClass = "text-sm text-ivory/75 transition-colors hover:text-white";

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
        <div>
          <Link href="/" aria-label={`${site.shortName} home`} className="inline-block">
            <Image src="/brand/logicyn-logo-light.png" alt={site.name} width={1376} height={393} className="h-auto w-56" />
          </Link>
          <p className="mt-5 max-w-xs text-sm text-ivory/75">{site.description}</p>
        </div>

        <FooterColumn title="Company">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Services">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className={linkClass}>
                {s.shortTitle}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title="Get in touch">
          <li>
            <Link href={site.cta.href} className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              {site.cta.label} →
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
          {serviceArea && (
            <li className="flex items-start gap-2 text-sm text-ivory/75">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-sage-light" aria-hidden />
              {serviceArea}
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
            © {year} {site.name}. <span className="italic">{site.tagline}</span>
          </p>
          <ul className="flex gap-5">
            {site.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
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
