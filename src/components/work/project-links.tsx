import { CodeIcon, ExternalLinkIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import type { Project } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** "Visit the live site" and "View the code", opening in a new tab. */
export function ProjectLinks({ project, t, light = false }: { project: Project; t: Dictionary; light?: boolean }) {
  return (
    <>
      {project.liveUrl && (
        <ButtonLink href={project.liveUrl} variant={light ? "light" : "primary"} target="_blank" rel="noopener noreferrer">
          {t.work.visitLive} <ExternalLinkIcon className="size-4" aria-hidden />
          <span className="sr-only">{t.work.newTab}</span>
        </ButtonLink>
      )}
      {project.codeUrl && (
        <ButtonLink href={project.codeUrl} variant={light ? "outlineLight" : "secondary"} target="_blank" rel="noopener noreferrer">
          <CodeIcon className="size-4" aria-hidden /> {t.work.viewCode}
          <span className="sr-only">{t.work.newTab}</span>
        </ButtonLink>
      )}
    </>
  );
}

export function KindBadge({ project, t }: { project: Project; t: Dictionary }) {
  return (
    <span className="rounded-full bg-forest px-2.5 py-0.5 text-xs font-semibold text-white">{t.work.kinds[project.kind]}</span>
  );
}

export function TechList({ project, t }: { project: Project; t: Dictionary }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={t.work.technologies}>
      {project.technologies.map((tech) => (
        <li key={tech} className="rounded-md border border-charcoal/10 bg-white px-2.5 py-1 text-sm text-charcoal/80">
          {tech}
        </li>
      ))}
    </ul>
  );
}
