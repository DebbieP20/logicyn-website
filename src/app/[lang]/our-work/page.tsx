import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { ProjectCard } from "@/components/work/project-card";
import { getProjects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return pageMetadata(locale, "/our-work", { title: t.work.title, description: t.work.intro });
}

export default async function OurWorkPage() {
  const { t, locale } = await getDictionary();
  return (
    <>
      <PageHeader title={t.work.title} intro={t.work.intro} />
      <Section snug>
        <ul className="space-y-8">
          {getProjects(locale).map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} locale={locale} t={t} />
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand title={t.work.ctaTitle} text={t.work.ctaText} />
    </>
  );
}
