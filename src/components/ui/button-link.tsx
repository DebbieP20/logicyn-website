import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-forest text-white hover:bg-forest-dark",
  secondary: "border border-charcoal/20 bg-white text-charcoal hover:border-forest hover:text-forest",
  light: "bg-white text-forest hover:bg-ivory",
  outlineLight: "border border-white/40 text-white hover:bg-white/10",
};

const sizes = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

/** A link that looks like a button. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: React.ComponentProps<typeof Link> & { variant?: keyof typeof variants; size?: keyof typeof sizes }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </Link>
  );
}
