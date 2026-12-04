/** Title block at the top of every inner page. */
export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: React.ReactNode }) {
  return (
    <section className="border-b border-charcoal/10 bg-ivory">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        {eyebrow && <p className="text-sm font-bold tracking-wide text-sage-dark uppercase">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-3xl sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </section>
  );
}
