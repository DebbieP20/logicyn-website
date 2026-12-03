import { describe, expect, it } from "vitest";
import { getService, services } from "./services";

describe("services content", () => {
  it("has six services with unique, URL-friendly slugs", () => {
    expect(services).toHaveLength(6);
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("keeps every service short: four benefits, four examples, one-line intro", () => {
    for (const s of services) {
      expect(s.benefits, s.slug).toHaveLength(4);
      expect(s.goodFor, s.slug).toHaveLength(4);
      expect(s.intro.length, s.slug).toBeLessThanOrEqual(120);
      expect(s.summary.length, s.slug).toBeLessThanOrEqual(50);
    }
  });

  it("finds a service by slug", () => {
    expect(getService("website-redesign")?.title).toBe("Website Redesign");
    expect(getService("nope")).toBeUndefined();
  });
});

describe("slug list used by the proxy", () => {
  it("matches the services, in order", async () => {
    const { serviceSlugs } = await import("./slugs");
    expect([...serviceSlugs]).toEqual(services.map((s) => s.slug));
  });
});
