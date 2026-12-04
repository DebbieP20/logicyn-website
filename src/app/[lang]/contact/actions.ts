"use server";

import { getService } from "@/content/services";
import { isLocale } from "@/i18n/config";
import { dictionaryFor } from "@/i18n/dictionary";
import { inquiryInbox, sendEmail } from "@/lib/email";
import { confirmationEmail, notificationEmail } from "@/lib/email-templates";
import { type FormState, checkInquiry, inquiryEmail, inquiryFields } from "@/lib/inquiry";
import { isRateLimited, visitorKey } from "@/lib/rate-limit";
import { site } from "@/lib/site";
import { minFillTimeOff } from "@/lib/test-switches";

const HOUR = 60 * 60 * 1000;
/** Real people take longer than this to fill in the form; most bots don't. */
const MIN_FILL_MS = 3000;

/** Receives the project inquiry form (technical plan, section 5). */
export async function sendInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = Object.fromEntries(inquiryFields.map((f) => [f, String(formData.get(f) ?? "")]));
  const lang = String(formData.get("lang") ?? "en");
  const locale = isLocale(lang) ? lang : "en";

  // Spam check 1: a field hidden from people. Bots fill it in; pretend it worked so they move on.
  if (String(formData.get("company") ?? "") !== "") return { status: "success" };

  // Spam check 2: sent too quickly after the page opened.
  const startedAt = Number(formData.get("startedAt") ?? 0);
  if (!minFillTimeOff() && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", reason: "spam", values, attempt: Date.now() };
  }

  const checked = checkInquiry(values);
  if (!checked.ok) return { status: "error", reason: "fields", errors: checked.errors, values, attempt: Date.now() };

  // Spam check 3: a few messages per visitor per hour.
  if (isRateLimited(`inquiry:${await visitorKey()}`, 5, HOUR)) return { status: "error", reason: "tooMany", values, attempt: Date.now() };

  const inbox = inquiryInbox();
  const { inquiry } = checked;
  // The email goes to the owner, so its labels are in English.
  const en = dictionaryFor("en").contact.form;
  const serviceName = inquiry.service === "other" ? en.other : (getService("en", inquiry.service)?.title ?? inquiry.service);
  const language = locale === "es" ? "Spanish" : "English";
  const email = inquiryEmail(inquiry, {
    language,
    serviceName,
    budgetLabel: inquiry.budget ? en.budgets[inquiry.budget] : "",
    timelineLabel: inquiry.timeline ? en.timelines[inquiry.timeline] : "",
  });

  // Without an inbox (a developer's computer or a preview) the email is only printed to the log.
  const sent = await sendEmail({
    to: inbox ?? "(no inbox set)",
    replyTo: inquiry.email,
    ...email,
    html: notificationEmail({
      heading: inquiry.businessName ? `${inquiry.fullName} · ${inquiry.businessName}` : inquiry.fullName,
      rows: [
        { label: "Name", value: inquiry.fullName },
        { label: "Email", value: inquiry.email, href: `mailto:${inquiry.email}` },
        ...(inquiry.businessName ? [{ label: "Business", value: inquiry.businessName }] : []),
        ...(inquiry.websiteUrl ? [{ label: "Current website", value: inquiry.websiteUrl, href: inquiry.websiteUrl }] : []),
        { label: "Service", value: serviceName },
        ...(inquiry.budget ? [{ label: "Budget", value: en.budgets[inquiry.budget] }] : []),
        ...(inquiry.timeline ? [{ label: "Timeline", value: en.timelines[inquiry.timeline] }] : []),
        { label: "Language", value: language },
      ],
      description: inquiry.projectDescription,
      replyTo: inquiry.email,
      replyName: inquiry.fullName.split(/\s+/)[0],
      siteUrl: site.url,
    }),
  });
  if (!sent || (!inbox && process.env.VERCEL_ENV === "production")) {
    return { status: "error", reason: "failed", values, attempt: Date.now() };
  }

  // "We received your message", in the visitor's language. The inquiry has already
  // reached the business, so a failure here is only logged.
  const t = dictionaryFor(locale);
  const confirmation = confirmationEmail({
    lang: locale,
    firstName: inquiry.fullName.split(/\s+/)[0],
    serviceName:
      inquiry.service === "other" ? t.email.yourProject : (getService(locale, inquiry.service)?.shortTitle ?? t.email.yourProject),
    text: { ...t.email, nextTitle: t.contact.nextTitle, next: t.contact.next },
    siteUrl: site.url,
  });
  const confirmed = await sendEmail({
    to: inquiry.email,
    replyTo: inbox,
    fromName: "LOGICYN Digital Solutions",
    ...confirmation,
  });
  if (!confirmed) console.error("Confirmation email to the visitor failed (the inquiry itself was delivered).");

  return { status: "success" };
}
