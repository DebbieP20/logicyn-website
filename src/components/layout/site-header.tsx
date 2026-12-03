"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { ButtonLink } from "@/components/ui/button-link";
import type { Locale } from "@/i18n/config";
import { localizePath, parsePath } from "@/i18n/routes";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type NavItem = { path: string; href: string; label: string };
type HeaderText = { main: string; openMenu: string; closeMenu: string; homeLink: string; language: string };

/** "/services/website-redesign" counts as being in "/services". */
function isActive(canonicalPath: string, path: string) {
  return path === "/" ? canonicalPath === "/" : canonicalPath === path || canonicalPath.startsWith(`${path}/`);
}

export function SiteHeader({
  locale,
  nav,
  cta,
  text,
}: {
  locale: Locale;
  nav: NavItem[];
  cta: { href: string; label: string };
  text: HeaderText;
}) {
  const pathname = usePathname();
  const { canonicalPath } = parsePath(pathname);
  const [open, setOpen] = useState(false);
  // Close the phone menu when the page changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Escape closes the phone menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:h-18 sm:px-6 lg:gap-6">
        <Link href={localizePath(locale, "/")} className="shrink-0" aria-label={text.homeLink}>
          <Image
            src="/brand/logicyn-logo-wordmark.png"
            alt={site.name}
            width={1376}
            height={308}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav aria-label={text.main} className="ml-auto hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <NavLink key={item.path} href={item.href} active={isActive(canonicalPath, item.path)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        {/* Wrapped: the button's own inline-flex would override "hidden". */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitch locale={locale} label={text.language} />
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        </div>

        <LanguageSwitch locale={locale} label={text.language} className="ml-auto lg:hidden" />
        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-lg text-charcoal hover:bg-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? text.closeMenu : text.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <XIcon className="size-6" aria-hidden /> : <MenuIcon className="size-6" aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={text.main} className="border-t border-charcoal/10 bg-white px-4 pb-5 lg:hidden">
          <ul className="flex flex-col py-2">
            {nav.map((item) => (
              <li key={item.path}>
                <NavLink
                  href={item.href}
                  active={isActive(canonicalPath, item.path)}
                  className="block py-3 text-base"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink href={cta.href} size="lg" className="w-full" onClick={() => setOpen(false)}>
            {cta.label}
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}

function NavLink({
  href,
  active,
  className,
  onClick,
  children,
}: {
  href: string;
  active: boolean;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-semibold whitespace-nowrap text-charcoal/75 transition-colors hover:bg-ivory hover:text-forest",
        active && "bg-ivory text-forest",
        className,
      )}
    >
      {children}
    </Link>
  );
}
