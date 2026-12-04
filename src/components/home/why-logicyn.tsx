import { LifeBuoyIcon, MessagesSquareIcon, PencilRulerIcon, SmartphoneIcon } from "lucide-react";
import { Section } from "@/components/sections/section";
import { getDictionary } from "@/i18n/dictionary";

// Short and honest (technical plan, decision 8): no claims about rankings or results.
const icons = [PencilRulerIcon, MessagesSquareIcon, SmartphoneIcon, LifeBuoyIcon];

export async function WhyLogicyn() {
  const { t } = await getDictionary();
  return (
    <Section id="why" tone="forest" eyebrow={t.home.whyEyebrow} title={t.home.whyTitle}>
      <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.home.why.map(({ title, text }, i) => {
          const Icon = icons[i];
          return (
            <li key={title}>
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-sage-light ring-1 ring-white/15">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg text-white">{title}</h3>
              <p className="mt-1.5 text-white/75">{text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
