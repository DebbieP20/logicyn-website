"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** "/services/website-redesign" counts as being in "/services". */
function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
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
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:h-18 sm:px-6">
        <Link href="/" className="shrink-0" aria-label={`${site.shortName} home`}>
          <Image
            src="/brand/logicyn-logo-wordmark.png"
            alt={site.name}
            width={1376}
            height={308}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => (
            <NavLink key={item.href} href={item.href} active={isActive(pathname, item.href)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        {/* Wrapped: the button's own inline-flex would override "hidden". */}
        <div className="hidden lg:block">
          <ButtonLink href={site.cta.href}>{site.cta.label}</ButtonLink>
        </div>

        <button
          type="button"
          className="-mr-2 ml-auto grid size-11 place-items-center rounded-lg text-charcoal hover:bg-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <XIcon className="size-6" aria-hidden /> : <MenuIcon className="size-6" aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-charcoal/10 bg-white px-4 pb-5 lg:hidden">
          <ul className="flex flex-col py-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  active={isActive(pathname, item.href)}
                  className="block py-3 text-base"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <ButtonLink href={site.cta.href} size="lg" className="w-full" onClick={() => setOpen(false)}>
            {site.cta.label}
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
        "rounded-md px-3 py-2 text-sm font-semibold text-charcoal/75 transition-colors hover:bg-ivory hover:text-forest",
        active && "bg-ivory text-forest",
        className,
      )}
    >
      {children}
    </Link>
  );
}
