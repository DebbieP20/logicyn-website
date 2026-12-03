import { LifeBuoyIcon, MessagesSquareIcon, PencilRulerIcon, SmartphoneIcon } from "lucide-react";
import { Section } from "@/components/sections/section";

// Short and honest (technical plan, decision 8): no claims about rankings or results.
const reasons = [
  { icon: PencilRulerIcon, title: "Built around you", text: "No templates. Made for your business." },
  { icon: MessagesSquareIcon, title: "Easy to talk to", text: "Plain language and one direct contact." },
  { icon: SmartphoneIcon, title: "Works on every phone", text: "Fast, modern and secure." },
  { icon: LifeBuoyIcon, title: "Here after launch", text: "Updates and support when you need them." },
];

export function WhyLogicyn() {
  return (
    <Section id="why" tone="forest" eyebrow="Why LOGICYN" title="Why work with us">
      <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-sage-light ring-1 ring-white/15">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg text-white">{title}</h3>
            <p className="mt-1.5 text-white/75">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
