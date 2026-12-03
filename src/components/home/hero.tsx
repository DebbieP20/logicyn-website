import { ArrowRightIcon } from "lucide-react";
import { HeroIllustration } from "@/components/home/hero-illustration";
import { ButtonLink } from "@/components/ui/button-link";
import { getDictionary } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/routes";
import { site } from "@/lib/site";

export async function Hero() {
  const { t, locale } = await getDictionary();
  return (
    <section className="overflow-hidden bg-linear-to-b from-ivory to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-12 sm:px-6 sm:pt-20 lg:grid-cols-[1fr_1.1fr] lg:pb-16">
        <div>
          <h1 className="text-4xl leading-[1.1] sm:text-5xl">{t.home.title}</h1>
          <p className="mt-5 max-w-lg text-lg font-medium text-forest sm:text-xl">{t.home.subtitle}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={localizePath(locale, site.ctaPath)} size="lg">
              {t.nav.cta} <ArrowRightIcon className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href={localizePath(locale, "/services")} variant="secondary" size="lg">
              {t.home.explore}
            </ButtonLink>
          </div>
        </div>

        <HeroIllustration labels={t.home.illustration} />
      </div>
    </section>
  );
}
