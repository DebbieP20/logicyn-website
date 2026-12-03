import { describe, expect, it } from "vitest";
import en from "./en";
import es from "./es";

/** Every path to a piece of text, e.g. "home.steps.0.title". */
function keys(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return [prefix];
  if (Array.isArray(value)) return value.flatMap((v, i) => keys(v, `${prefix}.${i}`));
  return Object.entries(value as object).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe("dictionaries", () => {
  it("Spanish has exactly the same text pieces as English", () => {
    expect(keys(es).sort()).toEqual(keys(en).sort());
  });

  it("has no empty text and keeps the same {placeholders}", () => {
    const get = (d: object, path: string) => path.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], d) as string;
    for (const k of keys(en)) {
      expect(get(es, k).trim(), k).not.toBe("");
      expect(get(es, k).match(/\{\w+\}/g) ?? [], k).toEqual(get(en, k).match(/\{\w+\}/g) ?? []);
    }
  });
});
