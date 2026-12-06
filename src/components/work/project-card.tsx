import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { KindBadge } from "@/components/work/project-links";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { localizePath } from "@/i18n/routes";

/** A project on the Our Work page: picture, label, name, one line. */
export function ProjectCard({
  project,
  locale,
  t,
  headingLevel = 2,
}: {
  project: Project;
  locale: Locale;
  t: Dictionary;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link
      href={localizePath(locale, `/our-work/${project.slug}`)}
      className="group grid overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition hover:border-sage/50 hover:shadow-xl hover:shadow-forest/5 md:grid-cols-[1.2fr_1fr]"
    >
      <div className="relative overflow-hidden border-b border-charcoal/10 bg-ivory md:border-r md:border-b-0">
        <Image
          src={project.cover.image}
          alt={project.cover.alt}
          sizes="(min-width: 768px) 620px, 100vw"
          placeholder="blur"
          className="h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] md:absolute md:inset-0 md:h-full"
        />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-8">
        <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          <span className="text-sage-dark">{project.category}</span>
          <KindBadge project={project} t={t} />
        </p>
        <Heading className="mt-3 text-3xl">{project.name}</Heading>
        <p className="mt-3 text-muted">{project.summary}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-forest">
          {t.work.readStory}
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
