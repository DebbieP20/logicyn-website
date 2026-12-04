import { ButtonLink } from "@/components/ui/button-link";
import { getDictionary } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/routes";

export default async function NotFound() {
  const { t, locale } = await getDictionary();
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-bold tracking-wide text-sage-dark uppercase">{t.notFound.eyebrow}</p>
        <h1 className="mt-2 text-3xl sm:text-4xl">{t.notFound.title}</h1>
        <p className="mt-4 text-muted">{t.notFound.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={localizePath(locale, "/")} size="lg">
            {t.notFound.home}
          </ButtonLink>
          <ButtonLink href={localizePath(locale, "/contact")} variant="secondary" size="lg">
            {t.notFound.contact}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
