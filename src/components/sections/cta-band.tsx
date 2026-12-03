import { ArrowRightIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/lib/site";

/** Closing call to action used at the bottom of most pages. */
export function CtaBand({
  title = "Ready to get started?",
  text = "Free consultation. No obligation.",
  href = site.cta.href,
}: {
  title?: string;
  text?: string;
  /** Where the button goes, e.g. the contact form with a service already chosen. */
  href?: string;
}) {
  return (
    <section className="bg-forest">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl text-white sm:text-3xl">{title}</h2>
          <p className="mt-3 text-white/80">{text}</p>
        </div>
        <ButtonLink href={href} variant="light" size="lg">
          {site.cta.label} <ArrowRightIcon className="size-4" aria-hidden />
        </ButtonLink>
      </div>
    </section>
  );
}
