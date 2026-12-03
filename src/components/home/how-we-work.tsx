import { Section } from "@/components/sections/section";

const steps = [
  { title: "Discover", text: "A free conversation about your business, your customers and what you want to achieve." },
  { title: "Plan and quote", text: "A clear proposal with what we'll build, the timeline and the price. No surprises." },
  { title: "Design", text: "You see how your site will look on desktop and phone, and we refine it together." },
  { title: "Build and test", text: "We build it, test it on real devices, and share preview links so you can follow along." },
  { title: "Launch and support", text: "Your site goes live, and we stay available for updates, fixes and what comes next." },
];

export function HowWeWork() {
  return (
    <Section
      id="process"
      eyebrow="How we work"
      title="From first conversation to launch in five clear steps"
      intro="You always know what's happening, what comes next, and what it costs."
    >
      <ol className="grid gap-6 md:grid-cols-5 md:gap-4">
        {steps.map((step, i) => (
          <li key={step.title} className="relative rounded-2xl border border-charcoal/10 bg-white p-6 md:border-0 md:p-0">
            <div className="flex items-center gap-3 md:block">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">
                {i + 1}
              </span>
              {/* Connector between steps on wide screens. */}
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute top-5 left-14 hidden h-px w-[calc(100%-3rem)] bg-sage/40 md:block" />
              )}
              <h3 className="text-lg md:mt-5">{step.title}</h3>
            </div>
            <p className="mt-3 text-muted md:mt-2">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
