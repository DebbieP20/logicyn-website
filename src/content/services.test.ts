import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { getService, getServices } from "./services";
import { serviceSlugs } from "./slugs";

describe("services content", () => {
  it("has the same six services, in the same order, in every language", () => {
    for (const locale of locales) {
      expect(getServices(locale).map((s) => s.slug)).toEqual([...serviceSlugs]);
    }
  });

  it("keeps every service short: four benefits, four examples, a short intro and summary", () => {
    for (const locale of locales) {
      for (const s of getServices(locale)) {
        const id = `${locale}/${s.slug}`;
        expect(s.benefits, id).toHaveLength(4);
        expect(s.goodFor, id).toHaveLength(4);
        expect(s.intro.length, id).toBeLessThanOrEqual(120);
        expect(s.summary.length, id).toBeLessThanOrEqual(60);
      }
    }
  });

  it("finds a service by slug, in each language", () => {
    expect(getService("en", "website-redesign")?.title).toBe("Website Redesign");
    expect(getService("es", "website-redesign")?.title).toBe("Rediseño de sitios web");
    expect(getService("en", "nope")).toBeUndefined();
  });
});
