import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { ServiceGrid } from "@/components/services/service-card";
import { getServices } from "@/content/services";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return pageMetadata(locale, "/services", { title: t.nav.services, description: t.services.description });
}

export default async function ServicesPage() {
  const { t, locale } = await getDictionary();
  return (
    <>
      <PageHeader eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />
      <Section snug>
        <ServiceGrid services={getServices(locale)} locale={locale} learnMore={t.services.learnMore} />
      </Section>
      <CtaBand title={t.services.notSureTitle} text={t.services.notSureText} />
    </>
  );
}
