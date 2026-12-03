import { ArrowRightIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { HeroIllustration } from "@/components/home/hero-illustration";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="overflow-hidden bg-linear-to-b from-ivory to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 sm:pt-20 lg:grid-cols-[1fr_1.1fr] lg:pb-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-white px-3 py-1 text-sm font-semibold text-forest">
            <span className="size-1.5 rounded-full bg-sage" aria-hidden />
            {site.tagline}
          </p>
          <h1 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">
            Your business deserves more than just a website.
          </h1>
          <p className="mt-4 text-xl font-semibold text-forest sm:text-2xl">
            It deserves a digital solution built around you.
          </p>
          <p className="mt-6 max-w-xl text-lg text-muted">
            We design and develop custom websites and digital solutions that help businesses build their online presence,
            work smarter, and grow.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={site.cta.href} size="lg">
              {site.cta.label} <ArrowRightIcon className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="lg">
              Explore Services
            </ButtonLink>
          </div>
        </div>

        <HeroIllustration />
      </div>
    </section>
  );
}
