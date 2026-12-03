import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { getDictionary } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return pageMetadata(locale, "/contact", { title: t.contact.title, description: t.contact.intro });
}

// Filled in by a later milestone (docs/technical-plan.md, section 7).
export default async function Page() {
  const { t } = await getDictionary();
  return (
    <>
      <PageHeader title={t.contact.title} intro={t.contact.intro} />
      <CtaBand />
    </>
  );
}
