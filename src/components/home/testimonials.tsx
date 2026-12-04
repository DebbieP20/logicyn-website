import { Section } from "@/components/sections/section";
import { testimonials } from "@/content/testimonials";
import { getDictionary } from "@/i18n/dictionary";

/** Shown only once there are real testimonials (technical plan, decision 8). */
export async function Testimonials() {
  if (testimonials.length === 0) return null;
  const { t } = await getDictionary();
  return (
    <Section id="testimonials" tone="ivory" eyebrow={t.home.testimonialsEyebrow} title={t.home.testimonialsTitle}>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure className="h-full rounded-2xl bg-white p-6 shadow-sm">
              <blockquote className="text-charcoal">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                <span className="font-semibold text-charcoal">{t.name}</span>, {t.role}, {t.business}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
