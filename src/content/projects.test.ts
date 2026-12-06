import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { getProject, getProjects } from "./projects";
import { projectSlugs } from "./slugs";

describe("projects content", () => {
  it("matches the addresses the proxy knows", () => {
    for (const locale of locales) expect(getProjects(locale).map((p) => p.slug)).toEqual([...projectSlugs]);
  });

  it("has text and picture descriptions in every language", () => {
    for (const locale of locales) {
      for (const p of getProjects(locale)) {
        for (const value of [p.category, p.summary, p.challenge, p.solution, p.cover.alt, ...p.features]) {
          expect(value.trim(), `${locale}/${p.slug}`).not.toBe("");
        }
        for (const s of [...p.screens, ...p.phones]) expect(s.alt.trim()).not.toBe("");
      }
    }
  });

  it("labels the concept sites as concepts", () => {
    expect(getProject("en", "cafe-nogal")!.kind).toBe("concept");
    expect(getProject("en", "lirio-hair-studio")!.kind).toBe("concept");
  });

  it("shows TeamVory only as an independent project, and not on the home page", () => {
    const tv = getProject("en", "teamvory")!;
    expect(tv.kind).toBe("independent");
    expect(tv.featured).toBe(false);
  });
});
