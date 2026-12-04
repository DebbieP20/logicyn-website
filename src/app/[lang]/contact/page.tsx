import { LanguagesIcon, MailIcon, MapPinIcon } from "lucide-react";
import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { getServices } from "@/content/services";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { localizePath } from "@/i18n/routes";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return pageMetadata(locale, "/contact", { title: t.contact.title, description: t.contact.intro });
}

export default async function ContactPage() {
  const { t, locale } = await getDictionary();
  const services = Object.fromEntries(getServices(locale).map((s) => [s.slug, s.shortTitle]));

  return (
    <>
      <PageHeader title={t.contact.title} intro={t.contact.intro} />
      <Section snug>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <div className="rounded-2xl border border-charcoal/10 p-5 sm:p-8">
            <InquiryForm locale={locale} text={t.contact.form} services={services} privacyHref={localizePath(locale, "/privacy")} />
          </div>

          <aside className="space-y-8">
            <div>
              <h2 className="text-xl">{t.contact.nextTitle}</h2>
              <ol className="mt-5 space-y-5">
                {t.contact.next.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">{i + 1}</span>
                    <div>
                      <h3 className="text-base">{step.title}</h3>
                      <p className="mt-0.5 text-sm text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="space-y-3 rounded-2xl bg-ivory p-6 text-sm">
              {site.contact.email && (
                <li className="flex items-center gap-3">
                  <MailIcon className="size-4 text-sage" aria-hidden />
                  <a href={`mailto:${site.contact.email}`} className="font-semibold text-forest hover:underline">
                    {site.contact.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden />
                {t.footer.serviceArea}
              </li>
              <li className="flex items-start gap-3">
                <LanguagesIcon className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden />
                {t.about.languageText}
              </li>
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
