// The designed emails the site sends: a confirmation to the visitor (in their language)
// and the notification to the business. Built the way email needs: tables, inline
// styles and system fonts, so they look the same in Gmail, Outlook and Apple Mail.
// No server-only code here, so they can be unit tested.

const C = {
  forest: "#173F35",
  forestDark: "#0F2C25",
  charcoal: "#252B29",
  sageDark: "#456A53",
  muted: "#5B6360",
  ivory: "#F5F3EC",
  line: "#E4E2DA",
  white: "#FFFFFF",
};
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

/** Visitors' text goes into the email as text, never as HTML. */
export function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/** Keeps line breaks from a textarea. */
const paragraphs = (value: string) => escapeHtml(value).replace(/\r?\n/g, "<br>");

/** The shared frame: the logo in its own colors on white (as on the website), a white card, and a quiet footer. */
function frame({ lang, preheader, body, footer, siteUrl }: { lang: string; preheader: string; body: string; footer: string; siteUrl: string }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>LOGICYN Digital Solutions</title>
</head>
<body style="margin:0;padding:0;background:${C.ivory};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.ivory};">
  <tr><td align="center" style="padding:32px 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:${C.white};border-radius:12px;overflow:hidden;border:1px solid ${C.line};">
      <tr><td style="background:${C.white};padding:24px 32px 22px;border-bottom:3px solid ${C.forest};">
        <a href="${siteUrl}" style="text-decoration:none;">
          <img src="${siteUrl}/email/logicyn-logo.png" width="220" height="49" alt="LOGICYN Digital Solutions" style="display:block;border:0;background:${C.white};color:${C.charcoal};font-family:${FONT};font-size:20px;font-weight:700;">
        </a>
      </td></tr>
      <tr><td style="padding:36px 32px 32px;font-family:${FONT};font-size:16px;line-height:1.6;color:${C.charcoal};">
${body}
      </td></tr>
      <tr><td style="padding:22px 32px;border-top:1px solid ${C.line};font-family:${FONT};font-size:13px;line-height:1.5;color:${C.muted};">
        <strong style="color:${C.charcoal};">LOGICYN Digital Solutions</strong> · <em>Digital Solutions. Moving Business Forward.</em><br>
        <a href="${siteUrl}" style="color:${C.sageDark};">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a>
        ${footer ? `<p style="margin:12px 0 0;">${escapeHtml(footer)}</p>` : ""}
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

// ---------------------------------------------------------------------------

export type ConfirmationText = {
  subject: string;
  preheader: string;
  greeting: string;
  thanks: string;
  replyNote: string;
  signoff: string;
  footer: string;
  nextTitle: string;
  next: { title: string; text: string }[];
};

/**
 * "We received your message", to the visitor in their language. It repeats only their
 * first name and the service they chose, never their message: anyone can type someone
 * else's address into a form, so this email must not carry text a stranger wrote.
 */
export function confirmationEmail({
  lang,
  firstName,
  serviceName,
  text,
  siteUrl,
}: {
  lang: string;
  firstName: string;
  serviceName: string;
  text: ConfirmationText;
  siteUrl: string;
}) {
  const name = firstName.slice(0, 40);
  const greeting = text.greeting.replace("{name}", name);
  const thanks = text.thanks.replace("{service}", serviceName);

  const steps = text.next
    .map(
      (s, i) => `
          <tr>
            <td valign="top" width="36" style="padding:0 0 14px;">
              <div style="width:26px;height:26px;border-radius:13px;background:${C.forest};color:${C.white};font-size:13px;font-weight:700;line-height:26px;text-align:center;">${i + 1}</div>
            </td>
            <td valign="top" style="padding:2px 0 14px;font-size:15px;line-height:1.5;">
              <strong>${escapeHtml(s.title)}</strong><br><span style="color:${C.muted};">${escapeHtml(s.text)}</span>
            </td>
          </tr>`,
    )
    .join("");

  const body = `
        <p style="margin:0 0 16px;font-size:18px;font-weight:700;">${escapeHtml(greeting)}</p>
        <p style="margin:0 0 28px;">${escapeHtml(thanks)}</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.ivory};border-radius:10px;">
          <tr><td style="padding:22px 22px 8px;">
            <p style="margin:0 0 16px;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${C.sageDark};">${escapeHtml(text.nextTitle)}</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${steps}
            </table>
          </td></tr>
        </table>
        <p style="margin:28px 0 0;">${escapeHtml(text.replyNote)}</p>
        <p style="margin:20px 0 0;">${escapeHtml(text.signoff)}</p>`;

  const plain = [
    greeting,
    "",
    thanks,
    "",
    `${text.nextTitle}:`,
    ...text.next.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`),
    "",
    text.replyNote,
    "",
    text.signoff,
    "LOGICYN Digital Solutions · Digital Solutions. Moving Business Forward.",
    siteUrl,
    "",
    text.footer,
  ].join("\n");

  return {
    subject: `${text.subject} · LOGICYN Digital Solutions`,
    html: frame({ lang, preheader: text.preheader, body, footer: text.footer, siteUrl }),
    text: plain,
  };
}

// ---------------------------------------------------------------------------

export type NotificationRow = { label: string; value: string; href?: string };

/** The notification to the business: every answer laid out, and a Reply button. */
export function notificationEmail({
  heading,
  rows,
  description,
  replyTo,
  replyName,
  siteUrl,
}: {
  heading: string;
  rows: NotificationRow[];
  description: string;
  replyTo: string;
  replyName: string;
  siteUrl: string;
}) {
  const table = rows
    .map(
      (r) => `
          <tr>
            <td valign="top" width="150" style="padding:9px 12px 9px 0;border-bottom:1px solid ${C.line};font-size:14px;color:${C.muted};">${escapeHtml(r.label)}</td>
            <td valign="top" style="padding:9px 0;border-bottom:1px solid ${C.line};font-size:15px;font-weight:600;color:${C.charcoal};word-break:break-word;">${
              r.href ? `<a href="${escapeHtml(r.href)}" style="color:${C.forest};">${escapeHtml(r.value)}</a>` : escapeHtml(r.value)
            }</td>
          </tr>`,
    )
    .join("");

  const mailto = `mailto:${encodeURIComponent(replyTo)}?subject=${encodeURIComponent("Re: your project inquiry · LOGICYN Digital Solutions")}`;

  const body = `
        <p style="margin:0 0 6px;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${C.sageDark};">New project inquiry</p>
        <p style="margin:0 0 24px;font-size:22px;font-weight:700;line-height:1.3;">${escapeHtml(heading)}</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${table}
        </table>
        <p style="margin:28px 0 8px;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${C.sageDark};">Project</p>
        <div style="background:${C.ivory};border-radius:10px;padding:18px 20px;font-size:15px;line-height:1.6;">${paragraphs(description)}</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 0;">
          <tr><td style="border-radius:8px;background:${C.forest};">
            <a href="${mailto}" style="display:inline-block;padding:13px 24px;font-family:${FONT};font-size:15px;font-weight:700;color:${C.white};text-decoration:none;">Reply to ${escapeHtml(replyName)}</a>
          </td></tr>
        </table>
        <p style="margin:14px 0 0;font-size:13px;color:${C.muted};">Or just press Reply: it goes straight to them.</p>`;

  return frame({ lang: "en", preheader: `New project inquiry: ${heading}`, body, footer: "", siteUrl });
}
