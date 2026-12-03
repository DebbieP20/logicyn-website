import { Section } from "@/components/sections/section";
import { ServiceGrid } from "@/components/services/service-card";
import { ButtonLink } from "@/components/ui/button-link";
import { services } from "@/content/services";

export function ServicesPreview() {
  return (
    <Section id="services" snug eyebrow="What we do" title="How we can help">
      <ServiceGrid services={services} />
      <div className="mt-10">
        <ButtonLink href="/services" variant="secondary" size="lg">
          See all services
        </ButtonLink>
      </div>
    </Section>
  );
}
