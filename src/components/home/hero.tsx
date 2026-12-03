import { ArrowRightIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { HeroIllustration } from "@/components/home/hero-illustration";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="overflow-hidden bg-linear-to-b from-ivory to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 sm:pt-20 lg:grid-cols-[1fr_1.1fr] lg:pb-24">
        <div>
          <h1 className="text-4xl leading-[1.1] sm:text-5xl">
            A Smarter Way to Grow Your Business.
          </h1>
          <p className="mt-5 max-w-lg text-lg font-medium text-forest sm:text-xl">
            Custom websites and technology solutions designed to make a difference.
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
