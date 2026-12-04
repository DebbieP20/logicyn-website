import { CheckIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HowWeWork } from "@/components/home/how-we-work";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { getService, getServices } from "@/content/services";
import { serviceSlugs } from "@/content/slugs";
import { format, getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { localizePath } from "@/i18n/routes";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { locale } = await getDictionary();
  const { slug } = await params;
  const service = getService(locale, slug);
  if (!service) return {};
  return pageMetadata(locale, `/services/${slug}`, { title: service.title, description: service.intro });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { t, locale } = await getDictionary();
  const service = getService(locale, (await params).slug);
  if (!service) notFound();
  const { title, shortTitle, intro, benefits, goodFor, icon: Icon } = service;
  const others = getServices(locale).filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader eyebrow={t.services.eyebrow} title={title} intro={intro} />

      <Section snug compact>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-charcoal/10 p-6 sm:p-8">
            <span className="grid size-12 place-items-center rounded-xl bg-sage-light text-forest">
              <Icon className="size-6" aria-hidden />
            </span>
            <h2 className="mt-5 text-2xl">{t.services.whatYouGet}</h2>
            <ul className="mt-5 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest text-white">
                    <CheckIcon className="size-3.5" aria-hidden />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-ivory p-6 sm:p-8">
            <h2 className="text-2xl">{t.services.greatFor}</h2>
            <ul className="mt-5 space-y-3">
              {goodFor.map((g) => (
                <li key={g} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sage" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <HowWeWork compact />

      <Section tone="ivory" compact title={t.services.others}>
        <ul className="flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={localizePath(locale, `/services/${s.slug}`)}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:border-forest hover:text-forest"
              >
                <s.icon className="size-4 text-sage" aria-hidden />
                {s.shortTitle}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title={format(t.services.interested, { service: shortTitle.toLowerCase() })}
        path={`/contact?service=${service.slug}`}
      />
    </>
  );
}
