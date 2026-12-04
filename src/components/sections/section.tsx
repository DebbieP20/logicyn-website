import { cn } from "@/lib/utils";

/** A page band with an optional heading and intro. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "white",
  snug = false,
  compact = false,
  className,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: React.ReactNode;
  tone?: "white" | "ivory" | "forest";
  /** Less space on top, for a section that continues straight after the hero. */
  snug?: boolean;
  /** Less space all round, for short sections on inner pages. */
  compact?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const dark = tone === "forest";
  return (
    <section
      id={id}
      className={cn(tone === "ivory" && "bg-ivory", dark && "bg-forest text-white", "scroll-mt-20", className)}
    >
      <div
        className={cn(
          "mx-auto max-w-6xl px-4 sm:px-6",
          snug ? "pt-6 sm:pt-8" : compact ? "pt-12 sm:pt-14" : "pt-16 sm:pt-24",
          compact ? "pb-12 sm:pb-14" : "pb-16 sm:pb-24",
        )}
      >
        {eyebrow && <p className={cn("text-sm font-bold tracking-wide uppercase", dark ? "text-sage-light" : "text-sage-dark")}>{eyebrow}</p>}
        {title && <h2 className={cn("mt-2 max-w-3xl text-3xl sm:text-4xl", dark && "text-white")}>{title}</h2>}
        {intro && <p className={cn("mt-4 max-w-2xl text-lg", dark ? "text-white/80" : "text-muted")}>{intro}</p>}
        <div className={cn(title || intro ? (compact ? "mt-8" : "mt-12") : undefined)}>{children}</div>
      </div>
    </section>
  );
}
