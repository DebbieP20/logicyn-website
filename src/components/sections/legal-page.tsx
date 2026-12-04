import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import type { LegalDoc } from "@/content/legal";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/routes";

/** Privacy Policy and Terms: a readable column of short sections. */
export function LegalPage({ doc, locale }: { doc: LegalDoc; locale: Locale }) {
  return (
    <>
      <PageHeader title={doc.title} intro={doc.intro} />
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6">
      <article className="max-w-3xl">
        <p className="text-sm text-muted">{doc.updated}</p>
        {doc.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl sm:text-2xl">{section.heading}</h2>
            {section.list && !section.paragraphs?.[0]?.endsWith(":") && <List items={section.list} />}
            {section.paragraphs?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-charcoal/85">
                {p}
              </p>
            ))}
            {section.list && section.paragraphs?.[0]?.endsWith(":") && <List items={section.list} />}
            {section.contactLink && (
              <p className="mt-3">
                <Link href={localizePath(locale, "/contact")} className="font-semibold text-forest underline-offset-4 hover:underline">
                  {section.contactLink} →
                </Link>
              </p>
            )}
          </section>
        ))}
      </article>
      </div>
    </>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-charcoal/85">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sage" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}
