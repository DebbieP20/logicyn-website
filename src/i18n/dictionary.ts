import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { type Locale, isLocale } from "@/i18n/config";
import en, { type Dictionary } from "@/i18n/dictionaries/en";
import es from "@/i18n/dictionaries/es";

const dictionaries: Record<Locale, Dictionary> = { en, es };

/** The language of the page being rendered (from the /[lang] part of the route). */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

/** The text for the page being rendered, plus its language. */
export async function getDictionary(): Promise<{ t: Dictionary; locale: Locale }> {
  const locale = await getLocale();
  return { t: dictionaries[locale], locale };
}

export function dictionaryFor(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Fills {placeholders}: format("Interested in {service}?", { service: "SEO" }). */
export function format(text: string, values: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}
