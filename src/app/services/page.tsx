import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { ServiceGrid } from "@/components/services/service-card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom websites, website redesign, online stores, web applications, automation, and website maintenance and support for small businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="How we can help" intro="Websites and digital tools, built around your business." />
      <Section snug>
        <ServiceGrid services={services} />
      </Section>
      <CtaBand title="Not sure what you need?" text="Tell us about your business. We'll suggest the best place to start." />
    </>
  );
}
