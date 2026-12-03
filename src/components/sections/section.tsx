import { cn } from "@/lib/utils";

/** A page band with an optional heading and intro. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: React.ReactNode;
  tone?: "white" | "ivory" | "forest";
  className?: string;
  children: React.ReactNode;
}) {
  const dark = tone === "forest";
  return (
    <section
      id={id}
      className={cn(tone === "ivory" && "bg-ivory", dark && "bg-forest text-white", "scroll-mt-20", className)}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        {eyebrow && <p className={cn("text-sm font-bold tracking-wide uppercase", dark ? "text-sage-light" : "text-sage")}>{eyebrow}</p>}
        {title && <h2 className={cn("mt-2 max-w-3xl text-3xl sm:text-4xl", dark && "text-white")}>{title}</h2>}
        {intro && <p className={cn("mt-4 max-w-2xl text-lg", dark ? "text-white/80" : "text-muted")}>{intro}</p>}
        <div className={cn(title || intro ? "mt-12" : undefined)}>{children}</div>
      </div>
    </section>
  );
}
