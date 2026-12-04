import { ArrowRightIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { getDictionary } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/routes";
import { site } from "@/lib/site";

/** Closing call to action used at the bottom of most pages. */
export async function CtaBand({
  title,
  text,
  path = site.ctaPath,
}: {
  title?: string;
  text?: string;
  /** Canonical path the button goes to, e.g. the contact form with a service already chosen. */
  path?: string;
}) {
  const { t, locale } = await getDictionary();
  return (
    <section className="bg-forest">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl text-white sm:text-3xl">{title ?? t.cta.title}</h2>
          <p className="mt-3 text-white/80">{text ?? t.cta.text}</p>
        </div>
        <ButtonLink href={localizePath(locale, path)} variant="light" size="lg">
          {t.nav.cta} <ArrowRightIcon className="size-4" aria-hidden />
        </ButtonLink>
      </div>
    </section>
  );
}
