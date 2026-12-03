import { GaugeIcon, HandshakeIcon, LifeBuoyIcon, MessagesSquareIcon, PencilRulerIcon, ShieldCheckIcon } from "lucide-react";
import { Section } from "@/components/sections/section";

// Only promises we can keep (technical plan, decision 8): no claims about rankings or results.
const reasons = [
  {
    icon: PencilRulerIcon,
    title: "Built around your business",
    text: "No one-size-fits-all templates. We start from your goals, your customers and the way you work.",
  },
  {
    icon: MessagesSquareIcon,
    title: "Clear, plain-language communication",
    text: "You talk directly to the person building your project, get regular updates, and never have to decode tech jargon.",
  },
  {
    icon: GaugeIcon,
    title: "Fast on every phone",
    text: "Every page is designed for phones first and built to load quickly, because that's where your customers are.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Modern and secure",
    text: "Current, well-supported technology, secure forms and regular updates, so your site stays safe and reliable.",
  },
  {
    icon: HandshakeIcon,
    title: "Transparent from the start",
    text: "A clear proposal and quote before any work begins, and preview links so you see progress along the way.",
  },
  {
    icon: LifeBuoyIcon,
    title: "Support after launch",
    text: "We don't disappear when the site goes live. Updates, fixes and new ideas are one message away.",
  },
];

export function WhyLogicyn() {
  return (
    <Section
      id="why"
      tone="forest"
      eyebrow="Why LOGICYN"
      title="A partner who cares about your results, not just the code"
      intro="Working with us is simple, honest and focused on what moves your business forward."
    >
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-sage-light ring-1 ring-white/15">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg text-white">{title}</h3>
            <p className="mt-2 text-white/75">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
