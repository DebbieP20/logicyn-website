import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import es from "@/i18n/dictionaries/es";
import { confirmationEmail, escapeHtml, notificationEmail } from "./email-templates";

const site = "https://logicyn-website.vercel.app";
const text = (d: typeof en) => ({ ...d.email, nextTitle: d.contact.nextTitle, next: d.contact.next });

describe("visitor confirmation", () => {
  it("greets by first name, names the service, and shows the next steps", () => {
    const e = confirmationEmail({ lang: "en", firstName: "Jane", serviceName: "Website Redesign", text: text(en), siteUrl: site });
    expect(e.subject).toBe("We received your message · LOGICYN Digital Solutions");
    expect(e.html).toContain("Hi Jane,");
    expect(e.html).toContain("about Website Redesign");
    expect(e.html).toContain("What happens next");
    expect(e.html).toContain(`${site}/email/logicyn-logo-light.png`);
    expect(e.text).toContain("1. We read your message");
  });

  it("is in Spanish for Spanish visitors", () => {
    const e = confirmationEmail({ lang: "es", firstName: "Ana", serviceName: "Rediseño web", text: text(es), siteUrl: site });
    expect(e.subject).toBe("Recibimos tu mensaje · LOGICYN Digital Solutions");
    expect(e.html).toContain('lang="es"');
    expect(e.html).toContain("Hola, Ana:");
    expect(e.html).toContain("Qué sigue");
  });

  it("treats a name as text, and keeps it short", () => {
    const e = confirmationEmail({ lang: "en", firstName: "<b>Bob</b>" + "x".repeat(80), serviceName: "SEO", text: text(en), siteUrl: site });
    expect(e.html).not.toContain("<b>Bob</b>");
    expect(e.html).toContain("&lt;b&gt;Bob&lt;/b&gt;");
    expect(e.html).not.toContain("x".repeat(41));
  });
});

describe("business notification", () => {
  it("lists every answer, keeps line breaks, and has a Reply button", () => {
    const html = notificationEmail({
      heading: "Jane Smith · Harbor Bakery",
      rows: [
        { label: "Email", value: "jane@example.com", href: "mailto:jane@example.com" },
        { label: "Service", value: "Online Stores" },
      ],
      description: "Line one\nLine <two>",
      replyTo: "jane@example.com",
      replyName: "Jane",
      siteUrl: site,
    });
    expect(html).toContain("Jane Smith · Harbor Bakery");
    expect(html).toContain("Online Stores");
    expect(html).toContain("Line one<br>Line &lt;two&gt;");
    expect(html).toContain("mailto:jane%40example.com?subject=");
    expect(html).toContain("Reply to Jane");
  });
});

describe("escapeHtml", () => {
  it("escapes every character that matters in HTML", () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  });
});
