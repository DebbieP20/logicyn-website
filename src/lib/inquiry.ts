import { z } from "zod";
import { serviceSlugs } from "@/content/slugs";

// The project inquiry form (technical plan, section 5): its fields, choices and checks.
// No server-only code here, so the rules can be unit tested.

export const budgetOptions = ["under-1k", "1k-3k", "3k-5k", "5k-plus", "not-sure"] as const;
export const timelineOptions = ["asap", "1-month", "1-3-months", "exploring"] as const;
export const serviceOptions = [...serviceSlugs, "other"] as const;

/** Error codes; the form shows them in the visitor's language. */
export type FieldError = "required" | "email" | "url" | "tooLong" | "choose";

const text = (max: number) =>
  z
    .string()
    .trim()
    .max(max, "tooLong");

const required = (max: number) => text(max).min(1, "required");

/** Accepts "example.com" too, and stores it with https:// in front. */
const website = text(200)
  .transform((v) => (v && !/^https?:\/\//i.test(v) ? `https://${v}` : v))
  .refine((v) => {
    if (!v) return true;
    try {
      const url = new URL(v);
      return url.hostname.includes(".");
    } catch {
      return false;
    }
  }, "url");

export const inquirySchema = z.object({
  fullName: required(100),
  email: required(200).pipe(z.email("email")),
  businessName: text(150),
  websiteUrl: website,
  service: z.enum(serviceOptions, "choose"),
  projectDescription: required(4000),
  budget: z.union([z.enum(budgetOptions), z.literal("")], "choose"),
  timeline: z.union([z.enum(timelineOptions), z.literal("")], "choose"),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryField = keyof Inquiry;
export const inquiryFields = Object.keys(inquirySchema.shape) as InquiryField[];

/** Checks the form; returns the clean inquiry, or an error code per field. */
export function checkInquiry(values: Record<string, string>):
  | { ok: true; inquiry: Inquiry }
  | { ok: false; errors: Partial<Record<InquiryField, FieldError>> } {
  const parsed = inquirySchema.safeParse(values);
  if (parsed.success) return { ok: true, inquiry: parsed.data };
  const errors: Partial<Record<InquiryField, FieldError>> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as InquiryField;
    errors[field] ??= (["required", "email", "url", "tooLong", "choose"].includes(issue.message)
      ? issue.message
      : field === "email"
        ? "email"
        : "required") as FieldError;
  }
  return { ok: false, errors };
}

/** What the visitor typed, for refilling the form after an error. */
export type FormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      reason: "fields" | "spam" | "tooMany" | "failed";
      errors?: Partial<Record<InquiryField, FieldError>>;
      values?: Record<string, string>;
      /** Changes with every try, so the form redraws its fields with what was typed. */
      attempt: number;
    };

/** The email the business receives. Labels are in English: it's the owner's inbox. */
export function inquiryEmail(
  inquiry: Inquiry,
  { language, serviceName, budgetLabel, timelineLabel }: { language: string; serviceName: string; budgetLabel: string; timelineLabel: string },
) {
  const lines = [
    `New project inquiry from the website (${language}).`,
    "",
    `Name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    inquiry.businessName && `Business: ${inquiry.businessName}`,
    inquiry.websiteUrl && `Current website: ${inquiry.websiteUrl}`,
    `Service: ${serviceName}`,
    inquiry.budget && `Budget: ${budgetLabel}`,
    inquiry.timeline && `Timeline: ${timelineLabel}`,
    "",
    "Project:",
    inquiry.projectDescription,
    "",
    "Reply to this email to answer them directly.",
  ].filter((l) => l !== "");
  // Blank lines back between the blocks.
  const text = lines.join("\n").replace("\nName:", "\n\nName:").replace("\nProject:", "\n\nProject:").replace("\nReply to", "\n\nReply to");
  const who = inquiry.businessName ? `${inquiry.fullName} (${inquiry.businessName})` : inquiry.fullName;
  return { subject: `New project inquiry: ${who} · ${serviceName}`, text };
}
