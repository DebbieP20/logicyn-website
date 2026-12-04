import { HandshakeIcon, LanguagesIcon, ScaleIcon, ShieldCheckIcon, SparklesIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { HowWeWork } from "@/components/home/how-we-work";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return pageMetadata(locale, "/about", { title: t.about.title, description: t.about.intro });
}

const valueIcons = [ScaleIcon, SparklesIcon, ShieldCheckIcon, HandshakeIcon];

export default async function AboutPage() {
  const { t } = await getDictionary();
  return (
    <>
      <PageHeader title={t.about.title} intro={t.about.intro} />

      <Section snug compact>
        <div className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-2xl sm:text-3xl">{t.about.missionTitle}</h2>
            <p className="mt-4 text-lg text-muted">{t.about.mission}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage-light/60 px-4 py-2 text-sm font-semibold text-forest">
              <LanguagesIcon className="size-4" aria-hidden /> {t.about.languageTitle}: {t.about.languageText}
            </p>
          </div>
          <Image
            src="/brand/logicyn-mark.png"
            alt=""
            width={307}
            height={328}
            className="mx-auto hidden h-auto w-40 opacity-90 md:block lg:w-48"
          />
        </div>
      </Section>

      <Section tone="ivory" compact title={t.about.valuesTitle}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.about.values.map(({ title, text }, i) => {
            const Icon = valueIcons[i];
            return (
              <li key={title} className="rounded-2xl bg-white p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-sage-light text-forest">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-1.5 text-muted">{text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <HowWeWork compact />
      <CtaBand />
    </>
  );
}
