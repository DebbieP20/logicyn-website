import { describe, expect, it } from "vitest";
import { checkInquiry, inquiryEmail } from "./inquiry";

const good = {
  fullName: "Jane Smith",
  email: "jane@example.com",
  businessName: "",
  websiteUrl: "",
  service: "website-redesign",
  projectDescription: "Our site is old and hard to use on phones.",
  budget: "",
  timeline: "",
};

describe("inquiry form checks", () => {
  it("accepts the required fields alone", () => {
    expect(checkInquiry(good).ok).toBe(true);
  });

  it("reports each missing or wrong field", () => {
    const result = checkInquiry({ ...good, fullName: "  ", email: "not-an-email", service: "", projectDescription: "" });
    expect(result).toEqual({
      ok: false,
      errors: { fullName: "required", email: "email", service: "choose", projectDescription: "required" },
    });
  });

  it("adds https:// to a website typed without it, and rejects nonsense", () => {
    const ok = checkInquiry({ ...good, websiteUrl: "mybakery.com" });
    expect(ok.ok && ok.inquiry.websiteUrl).toBe("https://mybakery.com");
    expect(checkInquiry({ ...good, websiteUrl: "not a site" })).toMatchObject({ ok: false, errors: { websiteUrl: "url" } });
  });

  it("rejects unknown choices and very long text", () => {
    expect(checkInquiry({ ...good, budget: "a-million" })).toMatchObject({ ok: false, errors: { budget: "choose" } });
    expect(checkInquiry({ ...good, projectDescription: "x".repeat(4001) })).toMatchObject({
      ok: false,
      errors: { projectDescription: "tooLong" },
    });
  });
});

describe("inquiry email", () => {
  it("has a clear subject and every answer the visitor gave", () => {
    const r = checkInquiry({ ...good, businessName: "Harbor Bakery", budget: "1k-3k", timeline: "1-month" });
    if (!r.ok) throw new Error("should be valid");
    const email = inquiryEmail(r.inquiry, {
      language: "Spanish",
      serviceName: "Website Redesign",
      budgetLabel: "$1,000 – $3,000",
      timelineLabel: "Within a month",
    });
    expect(email.subject).toBe("New project inquiry: Jane Smith (Harbor Bakery) · Website Redesign");
    expect(email.text).toContain("(Spanish)");
    expect(email.text).toContain("Budget: $1,000 – $3,000");
    expect(email.text).toContain("Our site is old and hard to use on phones.");
    expect(email.text).not.toContain("Current website:");
  });
});
