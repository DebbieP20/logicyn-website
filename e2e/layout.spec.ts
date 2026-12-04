import { expect, type Page, test } from "@playwright/test";

const pages = [
  { label: "Services", path: "/services", title: "How we can help" },
  { label: "Our Work", path: "/our-work", title: "Our Work" },
  { label: "About", path: "/about", title: "About LOGICYN" },
  { label: "Contact", path: "/contact", title: "Start a Project" },
];

/** On phones the links are inside the menu; open it first. */
async function mainNav(page: Page) {
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) await menu.click();
  return page.getByRole("navigation", { name: "Main" });
}

test("the main menu reaches every page and marks the current one", async ({ page }) => {
  for (const p of pages) {
    await page.goto("/");
    await (await mainNav(page)).getByRole("link", { name: p.label, exact: true }).click();
    await expect(page).toHaveURL(p.path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.title);
    await expect((await mainNav(page)).getByRole("link", { name: p.label, exact: true })).toHaveAttribute("aria-current", "page");
  }
});

test("Start a Project opens the contact page", async ({ page }) => {
  await page.goto("/about");
  await mainNav(page);
  await page.getByRole("banner").getByRole("link", { name: "Start a Project" }).click();
  await expect(page).toHaveURL("/contact");
});

test("the phone menu opens, closes with Escape, and closes after choosing a page", async ({ page }) => {
  test.skip(test.info().project.name !== "phone", "phones only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#mobile-menu").getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL("/about");
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

test("the footer links to the legal pages and every service", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");
  await expect(footer.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
  await expect(footer.getByRole("link", { name: "Website Redesign" })).toHaveAttribute("href", "/services/website-redesign");
  await expect(footer).toContainText(`© ${new Date().getFullYear()} LOGICYN Digital Solutions`);
});

test("the skip link jumps to the content", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop", "keyboard test");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("unknown pages show a friendly 404", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "We couldn't find that page." })).toBeVisible();
});

test("every page fits a small phone without sideways scrolling", async ({ page }) => {
  test.skip(test.info().project.name !== "phone", "phones only");
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ["/", ...pages.map((p) => p.path), "/services/automation-integrations", "/services/maintenance-support", "/privacy", "/terms", "/no-such-page", "/es", "/es/servicios/mantenimiento-y-soporte", "/es/contacto", "/our-work/teamvory", "/es/nuestro-trabajo/teamvory"]) {
    await page.goto(path);
    const wide = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(wide, path).toBeLessThanOrEqual(360);
  }
});
