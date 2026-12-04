import { Section } from "@/components/sections/section";
import { ProjectCard } from "@/components/work/project-card";
import { getProjects } from "@/content/projects";
import { getDictionary } from "@/i18n/dictionary";

/** Projects marked "featured". None are today, so the home page skips this section. */
export async function FeaturedWork() {
  const { t, locale } = await getDictionary();
  const featured = getProjects(locale).filter((p) => p.featured);
  if (featured.length === 0) return null;

  return (
    <Section id="work" tone="ivory" eyebrow={t.home.workEyebrow} title={t.home.workTitle}>
      <ul className="space-y-8">
        {featured.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} locale={locale} t={t} headingLevel={3} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
