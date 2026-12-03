import { Section } from "@/components/sections/section";

const steps = [
  { title: "Talk", text: "Tell us what you need." },
  { title: "Plan", text: "A clear quote. No surprises." },
  { title: "Build", text: "See progress as we go." },
  { title: "Launch", text: "Go live, with support after." },
];

export function HowWeWork({ compact = false }: { compact?: boolean }) {
  return (
    <Section id="process" compact={compact} eyebrow="How it works" title="Four simple steps">
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, i) => (
          <li key={step.title} className="relative rounded-2xl border border-charcoal/10 bg-white p-6 lg:border-0 lg:p-0">
            <div className="flex items-center gap-3 lg:block">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">
                {i + 1}
              </span>
              {/* Connector between steps on wide screens. */}
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute top-5 left-14 hidden h-px w-[calc(100%-3rem)] bg-sage/40 lg:block" />
              )}
              <h3 className="text-lg lg:mt-5">{step.title}</h3>
            </div>
            <p className="mt-2 text-muted lg:mt-1.5">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
