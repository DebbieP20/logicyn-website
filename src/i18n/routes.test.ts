import { describe, expect, it } from "vitest";
import { serviceSlugs } from "@/content/slugs";
import { localizePath, parsePath, switchLocale } from "./routes";

describe("localized addresses", () => {
  it("keeps English addresses as they are", () => {
    expect(localizePath("en", "/")).toBe("/");
    expect(localizePath("en", "/services/website-redesign")).toBe("/services/website-redesign");
  });

  it("translates Spanish addresses, keeping the query and anchor", () => {
    expect(localizePath("es", "/")).toBe("/es");
    expect(localizePath("es", "/services/website-redesign")).toBe("/es/servicios/rediseno-web");
    expect(localizePath("es", "/contact?service=e-commerce")).toBe("/es/contacto?service=e-commerce");
    expect(localizePath("es", "/#services")).toBe("/es#services");
  });

  it("reads an address back to its language and canonical path", () => {
    expect(parsePath("/")).toEqual({ locale: "en", canonicalPath: "/" });
    expect(parsePath("/about")).toEqual({ locale: "en", canonicalPath: "/about" });
    expect(parsePath("/es")).toEqual({ locale: "es", canonicalPath: "/" });
    expect(parsePath("/es/servicios/tiendas-en-linea")).toEqual({ locale: "es", canonicalPath: "/services/e-commerce" });
  });

  it("understands the internal addresses pages see while being prepared", () => {
    expect(parsePath("/en/services")).toEqual({ locale: "en", canonicalPath: "/services" });
    expect(parsePath("/en")).toEqual({ locale: "en", canonicalPath: "/" });
    expect(parsePath("/es/services/website-redesign")).toEqual({ locale: "es", canonicalPath: "/services/website-redesign" });
    expect(switchLocale("/en/services", "es")).toBe("/es/servicios");
    expect(switchLocale("/es/services", "en")).toBe("/services");
  });

  it("switches between languages on the same page", () => {
    expect(switchLocale("/services/web-applications", "es")).toBe("/es/servicios/aplicaciones-web");
    expect(switchLocale("/es/servicios/aplicaciones-web", "en")).toBe("/services/web-applications");
    expect(switchLocale("/es", "en")).toBe("/");
  });

  it("has a Spanish address for every service, and they're all different", () => {
    const spanish = serviceSlugs.map((s) => localizePath("es", `/services/${s}`));
    expect(new Set(spanish).size).toBe(serviceSlugs.length);
    for (const [i, s] of serviceSlugs.entries()) {
      expect(spanish[i]).not.toContain(s);
      expect(parsePath(spanish[i]).canonicalPath).toBe(`/services/${s}`);
    }
  });
});

describe("pages the proxy knows", () => {
  it("lists every top-level page folder", async () => {
    const { readdirSync } = await import("node:fs");
    const { pagePaths } = await import("@/content/slugs");
    const folders = readdirSync("src/app/[lang]", { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("["))
      .map((d) => d.name);
    expect([...pagePaths].filter(Boolean).sort()).toEqual(folders.sort());
  });
});
