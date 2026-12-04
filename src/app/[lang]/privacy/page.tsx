import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { getLegal } from "@/content/legal";
import { getLocale } from "@/i18n/dictionary";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const doc = getLegal("privacy", locale);
  return pageMetadata(locale, "/privacy", { title: doc.title, description: doc.description });
}

export default async function Page() {
  const locale = await getLocale();
  return <LegalPage doc={getLegal("privacy", locale)} locale={locale} />;
}
