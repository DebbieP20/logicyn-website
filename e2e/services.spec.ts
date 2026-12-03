import { expect, test } from "@playwright/test";

const services = [
  { slug: "custom-websites", title: "Custom Website Development", short: "Custom Websites" },
  { slug: "website-redesign", title: "Website Redesign", short: "Website Redesign" },
  { slug: "e-commerce", title: "E-commerce Development", short: "Online Stores" },
  { slug: "web-applications", title: "Custom Web Applications", short: "Web Applications" },
  { slug: "automation-integrations", title: "Business Automation and Integrations", short: "Automation" },
  { slug: "maintenance-support", title: "Website Maintenance and Support", short: "Maintenance & Support" },
];

test("the services page links to every service", async ({ page }) => {
  await page.goto("/services");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("How we can help");
  for (const s of services) {
    await expect(page.getByRole("main").getByRole("link", { name: new RegExp(s.short) })).toHaveAttribute("href", `/services/${s.slug}`);
  }
});

test("each service page has its title, what you get, examples and a project link", async ({ page }) => {
  for (const s of services) {
    await page.goto(`/services/${s.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(s.title);
    await expect(page).toHaveTitle(`${s.title} | LOGICYN`);
    await expect(page.getByRole("heading", { name: "What you get" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Great for" })).toBeVisible();
    await expect(page.getByRole("main").getByRole("link", { name: /Start a Project/ })).toHaveAttribute("href", `/contact?service=${s.slug}`);
    // Links to the five other services, not to itself.
    const others = page.getByRole("heading", { name: "Other services" }).locator("xpath=../..").getByRole("link");
    await expect(others).toHaveCount(5);
  }
});

test("clicking a service card opens its page, and the menu shows Services as current", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("main").getByRole("link", { name: /Online Stores/ }).click();
  await expect(page).toHaveURL("/services/e-commerce");
  const menu = page.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) await menu.click();
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Services", exact: true })).toHaveAttribute("aria-current", "page");
});

test("an unknown service shows the 404 page", async ({ page }) => {
  const res = await page.goto("/services/not-a-service");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "We couldn't find that page." })).toBeVisible();
});
