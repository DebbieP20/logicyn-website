import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/** A laptop screen: the screenshot under a simple browser bar. */
export function BrowserFrame({
  image,
  alt,
  sizes,
  priority,
  className,
}: {
  image: StaticImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-charcoal/10 bg-white shadow-2xl shadow-forest/15", className)}>
      <div aria-hidden className="flex gap-1.5 border-b border-charcoal/10 bg-ivory px-3 py-2">
        <span className="size-2.5 rounded-full bg-charcoal/15" />
        <span className="size-2.5 rounded-full bg-charcoal/15" />
        <span className="size-2.5 rounded-full bg-charcoal/15" />
      </div>
      <Image src={image} alt={alt} sizes={sizes} priority={priority} placeholder="blur" className="h-auto w-full" />
    </div>
  );
}

/** A phone screen with a charcoal edge. */
export function PhoneFrame({
  image,
  alt,
  sizes,
  className,
}: {
  image: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[1.75rem] bg-charcoal p-1.5 shadow-2xl shadow-forest/25", className)}>
      <Image src={image} alt={alt} sizes={sizes} placeholder="blur" className="h-auto w-full rounded-[1.4rem]" />
    </div>
  );
}
