import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button-link";
import { services } from "@/content/services";

export function ServicesPreview() {
  return (
    <Section
      id="services"
      eyebrow="What we do"
      title="Digital solutions for every stage of your business"
      intro="Whether you need your first website, a fresh redesign or a tool that saves your team hours, we build it around how you work."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ slug, title, summary, icon: Icon }) => (
          <li key={slug}>
            <Link
              href={`/services/${slug}`}
              className="group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-sage/50 hover:shadow-lg hover:shadow-forest/5"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-sage-light text-forest">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg">{title}</h3>
              <p className="mt-2 flex-1 text-muted">{summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                Learn more <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <ButtonLink href="/services" variant="secondary" size="lg">
          See all services
        </ButtonLink>
      </div>
    </Section>
  );
}
