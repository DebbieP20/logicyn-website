import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-bold tracking-wide text-sage uppercase">Page not found</p>
        <h1 className="mt-2 text-3xl sm:text-4xl">We couldn&apos;t find that page.</h1>
        <p className="mt-4 text-muted">It may have moved, or the address may be mistyped.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Go to the home page
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" size="lg">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
