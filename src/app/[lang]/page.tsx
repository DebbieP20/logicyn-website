import type { Metadata } from "next";
import { FeaturedWork } from "@/components/home/featured-work";
import { Hero } from "@/components/home/hero";
import { HowWeWork } from "@/components/home/how-we-work";
import { ServicesPreview } from "@/components/home/services-preview";
import { Testimonials } from "@/components/home/testimonials";
import { WhyLogicyn } from "@/components/home/why-logicyn";
import { CtaBand } from "@/components/sections/cta-band";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return pageMetadata(locale, "/", { description: t.meta.description });
}

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <FeaturedWork />
      <WhyLogicyn />
      <HowWeWork />
      <Testimonials />
      <CtaBand />
    </>
  );
}
