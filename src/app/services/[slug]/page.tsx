import { CheckIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HowWeWork } from "@/components/home/how-we-work";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { getService, services } from "@/content/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return { title: service.title, description: service.intro };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const { title, shortTitle, intro, benefits, goodFor, icon: Icon } = service;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader eyebrow="Services" title={title} intro={intro} />

      <Section snug compact>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-charcoal/10 p-6 sm:p-8">
            <span className="grid size-12 place-items-center rounded-xl bg-sage-light text-forest">
              <Icon className="size-6" aria-hidden />
            </span>
            <h2 className="mt-5 text-2xl">What you get</h2>
            <ul className="mt-5 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest text-white">
                    <CheckIcon className="size-3.5" aria-hidden />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-ivory p-6 sm:p-8">
            <h2 className="text-2xl">Great for</h2>
            <ul className="mt-5 space-y-3">
              {goodFor.map((g) => (
                <li key={g} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sage" aria-hidden />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <HowWeWork compact />

      <Section tone="ivory" compact title="Other services">
        <ul className="flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:border-forest hover:text-forest"
              >
                <s.icon className="size-4 text-sage" aria-hidden />
                {s.shortTitle}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title={`Interested in ${shortTitle.toLowerCase()}?`} href={`/contact?service=${service.slug}`} />
    </>
  );
}
