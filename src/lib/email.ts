import "server-only";
import { appendFile } from "node:fs/promises";
import nodemailer, { type Transporter } from "nodemailer";
import { Resend } from "resend";
import { emailCaptureFile } from "@/lib/test-switches";

export type Email = {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  /** The name shown as the sender. Defaults to "LOGICYN Website". */
  fromName?: string;
};

const SENDER_NAME = "LOGICYN Website";

/**
 * Which service sends email (technical plan, decision 9): Resend from the business domain
 * (launch), a Gmail account with an app password (to start), or none (printed to the log).
 */
export function emailService(): "resend" | "gmail" | null {
  if (process.env.RESEND_API_KEY) return "resend";
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) return "gmail";
  return null;
}

/** The inbox that receives project inquiries. */
export function inquiryInbox(): string | undefined {
  return process.env.INQUIRY_INBOX || process.env.GMAIL_USER || undefined;
}

/**
 * Sends an email. Returns true if it was sent (or, without an email service on a
 * developer's computer or a preview, printed to the log instead).
 * On the live site with no email service it returns false, so a visitor is never told
 * their message was sent when it wasn't.
 */
export async function sendEmail(email: Email): Promise<boolean> {
  const captureFile = emailCaptureFile();
  if (captureFile) {
    await appendFile(captureFile, JSON.stringify({ ...email, sentAt: new Date().toISOString() }) + "\n");
    return true;
  }

  const service = emailService();
  if (!service) {
    if (process.env.VERCEL_ENV === "production") {
      console.error("Email not sent: no email service is set up (RESEND_API_KEY or GMAIL_USER + GMAIL_APP_PASSWORD).");
      return false;
    }
    console.info(`[email not sent: no email service]\nTo: ${email.to}\nSubject: ${email.subject}\n\n${email.text}`);
    return true;
  }
  try {
    return service === "resend" ? await sendWithResend(email) : await sendWithGmail(email);
  } catch (e) {
    console.error("Email failed", e);
    return false;
  }
}

async function sendWithResend(email: Email): Promise<boolean> {
  const { fromName, ...message } = email;
  // EMAIL_FROM is "Name <address>"; the address stays, the name follows the email.
  const address = (process.env.EMAIL_FROM ?? "onboarding@resend.dev").replace(/^.*<(.+)>\s*$/, "$1").trim();
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: `${fromName ?? SENDER_NAME} <${address}>`,
    ...message,
  });
  if (error) {
    console.error("Email failed", error);
    return false;
  }
  return true;
}

let gmail: Transporter | undefined;

async function sendWithGmail(email: Email): Promise<boolean> {
  gmail ??= nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    // Google shows app passwords in groups of four; the spaces aren't part of it.
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD!.replace(/\s/g, "") },
  });
  const { fromName, ...message } = email;
  await gmail.sendMail({ from: { name: fromName ?? SENDER_NAME, address: process.env.GMAIL_USER! }, ...message });
  return true;
}
