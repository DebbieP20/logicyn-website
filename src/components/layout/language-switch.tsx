"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Locale, localeNames, locales } from "@/i18n/config";
import { switchLocale } from "@/i18n/routes";
import { cn } from "@/lib/utils";

/** "EN | ES": the same page in the other language. */
export function LanguageSwitch({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={cn("flex items-center rounded-lg border border-charcoal/15 p-0.5 text-xs font-bold", className)}>
      {locales.map((l) => (
        <Link
          key={l}
          href={switchLocale(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          className={cn(
            "rounded-md px-2 py-1.5 uppercase transition-colors",
            l === locale ? "bg-forest text-white" : "text-charcoal/70 hover:text-forest",
          )}
        >
          {l}
          {/* Read as "EN (English)": the visible letters stay part of the name (WCAG 2.5.3). */}
          <span className="sr-only"> ({localeNames[l]})</span>
        </Link>
      ))}
    </nav>
  );
}
