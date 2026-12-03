import { ArrowRightIcon, ExternalLinkIcon } from "lucide-react";
import { Section } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button-link";
import { BrowserFrame } from "@/components/work/screens";
import { kindLabel, projects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/routes";

export async function FeaturedWork() {
  const featured = projects.filter((p) => p.featured);
  if (featured.length === 0) return null;
  const { t, locale } = await getDictionary();

  return (
    <Section
      id="work"
      tone="ivory"
      eyebrow={t.home.workEyebrow}
      title={t.home.workTitle}
    >
      <ul className="space-y-16">
        {featured.map((p) => (
          <li key={p.slug} className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <BrowserFrame image={p.gallery[0]?.image ?? p.cover.image} alt={p.gallery[0]?.alt ?? p.cover.alt} sizes="(min-width: 1024px) 600px, 92vw" />
            <div>
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                <span className="text-sage">{p.category}</span>
                <span className="rounded-full bg-forest px-2.5 py-0.5 text-xs text-white">{kindLabel[p.kind]}</span>
              </p>
              <h3 className="mt-3 text-3xl">{p.name}</h3>
              <p className="mt-4 text-lg text-muted">{p.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.work.technologies}>
                {p.technologies.map((t) => (
                  <li key={t} className="rounded-md border border-charcoal/10 bg-white px-2.5 py-1 text-sm text-charcoal/80">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={localizePath(locale, `/our-work/${p.slug}`)}>
                  {t.work.readStory} <ArrowRightIcon className="size-4" aria-hidden />
                </ButtonLink>
                {p.liveUrl && (
                  <ButtonLink href={p.liveUrl} variant="secondary" target="_blank" rel="noopener noreferrer">
                    {t.work.visitLive} <ExternalLinkIcon className="size-4" aria-hidden />
                    <span className="sr-only">{t.work.newTab}</span>
                  </ButtonLink>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
