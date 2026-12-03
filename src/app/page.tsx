import { FeaturedWork } from "@/components/home/featured-work";
import { Hero } from "@/components/home/hero";
import { HowWeWork } from "@/components/home/how-we-work";
import { ServicesPreview } from "@/components/home/services-preview";
import { Testimonials } from "@/components/home/testimonials";
import { WhyLogicyn } from "@/components/home/why-logicyn";
import { CtaBand } from "@/components/sections/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <FeaturedWork />
      <WhyLogicyn />
      <HowWeWork />
      <Testimonials />
      <CtaBand title="Let's build something that moves your business forward." />
    </>
  );
}
