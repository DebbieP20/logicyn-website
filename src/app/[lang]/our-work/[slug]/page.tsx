import { ArrowLeftIcon, CheckIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { Section } from "@/components/sections/section";
import { KindBadge, ProjectLinks, TechList } from "@/components/work/project-links";
import { BrowserFrame, PhoneFrame } from "@/components/work/screens";
import { getProject } from "@/content/projects";
import { projectSlugs } from "@/content/slugs";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";
import { localizePath } from "@/i18n/routes";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/our-work/[slug]">): Promise<Metadata> {
  const { locale } = await getDictionary();
  const { slug } = await params;
  const project = getProject(locale, slug);
  if (!project) return {};
  return pageMetadata(locale, `/our-work/${slug}`, { title: `${project.name}: ${project.category}`, description: project.summary });
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/our-work/[slug]">) {
  const { t, locale } = await getDictionary();
  const project = getProject(locale, (await params).slug);
  if (!project) notFound();

  return (
    <>
      {/* Header: what it is, how it's labeled, where to see it. */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14">
          <Link
            href={localizePath(locale, "/our-work")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
          >
            <ArrowLeftIcon className="size-4" aria-hidden /> {t.work.back}
          </Link>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.25fr]">
            <div>
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                <span className="text-sage-dark">{project.category}</span>
                <KindBadge project={project} t={t} />
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl">{project.name}</h1>
              <p className="mt-5 text-lg text-muted">{project.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ProjectLinks project={project} t={t} />
              </div>
            </div>
            <BrowserFrame image={project.cover.image} alt={project.cover.alt} sizes="(min-width: 1024px) 620px, 92vw" priority />
          </div>
        </div>
      </section>

      {/* The story in two short paragraphs, then what it does. */}
      <Section compact>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl">{t.work.challenge}</h2>
            <p className="mt-3 text-muted">{project.challenge}</p>
          </div>
          <div>
            <h2 className="text-2xl">{t.work.solution}</h2>
            <p className="mt-3 text-muted">{project.solution}</p>
          </div>
        </div>
        <div className="mt-12 rounded-2xl border border-charcoal/10 p-6 sm:p-8">
          <h2 className="text-2xl">{t.work.features}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest text-white">
                  <CheckIcon className="size-3.5" aria-hidden />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-sm font-bold tracking-wide text-sage-dark uppercase">{t.work.technologies}</h3>
          <div className="mt-3">
            <TechList project={project} t={t} />
          </div>
        </div>
      </Section>

      {/* Screens on a laptop, then on a phone. */}
      <Section tone="ivory" compact title={t.work.gallery}>
        <ul className="grid gap-6 md:grid-cols-2">
          {project.screens.map((s) => (
            <li key={s.alt}>
              <figure>
                {/* The caption describes the picture, so the image itself needs no second description. */}
                <BrowserFrame image={s.image} alt="" sizes="(min-width: 768px) 540px, 92vw" />
                <figcaption className="mt-3 text-sm text-muted">{s.alt}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {project.phones.length > 0 && (
          <ul className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {project.phones.map((p) => (
              <li key={p.alt}>
                <figure>
                  <PhoneFrame image={p.image} alt="" sizes="(min-width: 640px) 240px, 45vw" />
                  <figcaption className="mt-3 text-sm text-muted">{p.alt}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <CtaBand title={t.work.ctaTitle} text={t.work.ctaText} />
    </>
  );
}
