import { Section } from "@/components/sections/section";
import { ServiceGrid } from "@/components/services/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { getServices } from "@/content/services";
import { getDictionary } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/routes";

export async function ServicesPreview() {
  const { t, locale } = await getDictionary();
  return (
    <Section id="services" snug eyebrow={t.home.servicesEyebrow} title={t.home.servicesTitle}>
      <ServiceGrid services={getServices(locale)} locale={locale} learnMore={t.services.learnMore} />
      <div className="mt-10">
        <ButtonLink href={localizePath(locale, "/services")} variant="secondary" size="lg">
          {t.home.seeAll}
        </ButtonLink>
      </div>
    </Section>
  );
}
