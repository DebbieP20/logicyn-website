import { GaugeIcon, ShieldCheckIcon, SmartphoneIcon } from "lucide-react";

// A drawn sample website on a laptop and a phone, in brand colors. It's an illustration
// of the kind of work we do, not a real client site, so it's hidden from screen readers.

function Bar({ className }: { className: string }) {
  return <span className={`block rounded-full ${className}`} />;
}

function SampleCard() {
  return (
    <span className="flex flex-col gap-1.5 rounded-lg border border-charcoal/10 bg-white p-2.5">
      <span className="size-5 rounded-md bg-sage-light" />
      <Bar className="h-1.5 w-4/5 bg-charcoal/70" />
      <Bar className="h-1 w-full bg-charcoal/15" />
      <Bar className="h-1 w-2/3 bg-charcoal/15" />
    </span>
  );
}

export function HeroIllustration({ labels }: { labels: { phone: string; fast: string; secure: string } }) {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-xl select-none lg:max-w-none">
      <div className="relative pr-10 pb-8 sm:pr-16">
        {/* Laptop: a browser window with a sample business site. */}
        <div className="overflow-hidden rounded-xl border border-charcoal/10 bg-white shadow-2xl shadow-forest/15">
          <div className="flex items-center gap-1.5 border-b border-charcoal/10 bg-ivory px-3 py-2">
            <span className="size-2.5 rounded-full bg-charcoal/15" />
            <span className="size-2.5 rounded-full bg-charcoal/15" />
            <span className="size-2.5 rounded-full bg-charcoal/15" />
            <span className="ml-3 h-4 flex-1 rounded-md bg-white" />
          </div>
          <div className="flex items-center justify-between px-5 py-3">
            <span className="flex items-center gap-2">
              <span className="size-4 rounded bg-forest" />
              <Bar className="h-2 w-16 bg-charcoal/80" />
            </span>
            <span className="hidden items-center gap-3 sm:flex">
              <Bar className="h-1.5 w-8 bg-charcoal/25" />
              <Bar className="h-1.5 w-8 bg-charcoal/25" />
              <Bar className="h-1.5 w-8 bg-charcoal/25" />
              <span className="h-5 w-14 rounded-md bg-forest" />
            </span>
          </div>
          <div className="mx-5 grid grid-cols-[1.2fr_1fr] items-center gap-4 rounded-xl bg-linear-to-br from-forest to-forest-dark p-5">
            <span className="flex flex-col gap-2">
              <Bar className="h-3 w-11/12 bg-white" />
              <Bar className="h-3 w-3/4 bg-white" />
              <Bar className="mt-1 h-1.5 w-full bg-white/40" />
              <Bar className="h-1.5 w-5/6 bg-white/40" />
              <span className="mt-2 flex gap-2">
                <span className="h-5 w-16 rounded-md bg-white" />
                <span className="h-5 w-14 rounded-md border border-white/40" />
              </span>
            </span>
            <span className="grid aspect-4/3 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15">
              <span className="size-10 rounded-full bg-sage/70" />
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 p-5">
            <SampleCard />
            <SampleCard />
            <SampleCard />
          </div>
        </div>

        {/* Phone: the same site, made for a small screen. */}
        <div className="absolute right-0 bottom-0 w-28 rounded-[1.6rem] bg-charcoal p-1.5 shadow-2xl shadow-forest/25 sm:w-36">
          <div className="flex flex-col gap-2 overflow-hidden rounded-[1.25rem] bg-white p-2.5">
            <span className="flex items-center justify-between">
              <span className="size-3 rounded bg-forest" />
              <span className="flex flex-col gap-0.5">
                <Bar className="h-0.5 w-3 bg-charcoal/60" />
                <Bar className="h-0.5 w-3 bg-charcoal/60" />
              </span>
            </span>
            <span className="flex flex-col gap-1.5 rounded-lg bg-forest p-2.5">
              <Bar className="h-2 w-full bg-white" />
              <Bar className="h-2 w-2/3 bg-white" />
              <Bar className="mt-1 h-1 w-full bg-white/40" />
              <span className="mt-1 h-3.5 w-12 rounded bg-white" />
            </span>
            <SampleCard />
            <SampleCard />
          </div>
        </div>

        {/* What every site gets. */}
        <span className="absolute top-[30%] -left-6 hidden items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-charcoal shadow-lg shadow-forest/10 ring-1 ring-charcoal/5 sm:inline-flex">
          <SmartphoneIcon className="size-3.5 text-forest" /> {labels.phone}
        </span>
        <span className="absolute top-[56%] -left-3 hidden items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-charcoal shadow-lg shadow-forest/10 ring-1 ring-charcoal/5 sm:inline-flex">
          <GaugeIcon className="size-3.5 text-forest" /> {labels.fast}
        </span>
        <span className="absolute bottom-3 left-6 hidden items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-charcoal shadow-lg shadow-forest/10 ring-1 ring-charcoal/5 sm:inline-flex">
          <ShieldCheckIcon className="size-3.5 text-forest" /> {labels.secure}
        </span>
      </div>
    </div>
  );
}
