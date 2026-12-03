import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { Service } from "@/content/services";

/** A service as a card that links to its page. */
export function ServiceCard({ service }: { service: Service }) {
  const { slug, shortTitle, summary, icon: Icon } = service;
  return (
    <Link
      href={`/services/${slug}`}
      className="group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-sage/50 hover:shadow-lg hover:shadow-forest/5"
    >
      <span className="grid size-12 place-items-center rounded-xl bg-sage-light text-forest">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="mt-5 text-lg">{shortTitle}</h3>
      <p className="mt-2 flex-1 text-muted">{summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
        Learn more <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <li key={s.slug}>
          <ServiceCard service={s} />
        </li>
      ))}
    </ul>
  );
}
