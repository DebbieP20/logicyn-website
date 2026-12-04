import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { localizePath } from "../src/i18n/routes";
import { pagePaths, projectSlugs, serviceSlugs } from "../src/content/slugs";

// The whole site, in both languages: accessibility (WCAG 2.2 AA), one h1, a unique title,
// no errors in the browser, every internal link working, and nothing wider than a phone.

const canonical = [
  ...pagePaths.map((p) => `/${p}`),
  ...serviceSlugs.map((s) => `/services/${s}`),
  ...projectSlugs.map((s) => `/our-work/${s}`),
];
const pages = (["en", "es"] as const).flatMap((l) => canonical.map((p) => localizePath(l, p)));

test("every page passes the accessibility checks and has one h1", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop", "one run is enough; phone widths are checked below");
  test.setTimeout(180_000);
  const problems: string[] = [];
  for (const path of pages) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    for (const v of results.violations) {
      problems.push(`${path}: ${v.id} (${v.impact}) ${v.help} → ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(" | ")}`);
    }
    const h1 = await page.locator("h1").count();
    if (h1 !== 1) problems.push(`${path}: ${h1} h1 headings`);
  }
  expect(problems).toEqual([]);
});

test("every page has its own title, no browser errors, and working links", async ({ page, request }) => {
  test.skip(test.info().project.name !== "desktop", "one run is enough");
  test.setTimeout(180_000);
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(`${page.url()}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && problems.push(`${page.url()}: console: ${m.text()}`));

  const titles = new Map<string, string>();
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const title = await page.title();
    if (titles.has(title)) problems.push(`${path}: same title as ${titles.get(title)} ("${title}")`);
    titles.set(title, path);
    for (const href of await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) {
      links.add(href.split("#")[0]);
    }
  }
  for (const href of links) {
    const status = (await request.get(href, { maxRedirects: 0 })).status();
    if (status !== 200) problems.push(`link ${href} answers ${status}`);
  }
  expect(problems).toEqual([]);
});

test("no page is wider than a small phone", async ({ page }) => {
  test.skip(test.info().project.name !== "phone", "phones only");
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 740 });
  const wide: string[] = [];
  for (const path of pages) {
    await page.goto(path);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    if (width > 360) wide.push(`${path}: ${width}px`);
  }
  expect(wide).toEqual([]);
});

test("links in the page code (what search engines read) point to real addresses", async ({ request }) => {
  test.skip(test.info().project.name !== "desktop", "one run is enough");
  for (const [path, expected] of [
    ["/services", ['href="/es/servicios"']],
    ["/es/servicios", ['href="/services"']],
  ] as const) {
    const html = await (await request.get(path)).text();
    for (const e of expected) expect(html, path).toContain(e);
    expect(html, path).not.toMatch(/href="\/en[/"]/);
    expect(html, path).not.toMatch(/href="\/es\/en[/"]/);
  }
});
