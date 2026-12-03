import { expect, test } from "@playwright/test";

test("home page has the logo, a heading and a title", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("banner").getByRole("img", { name: "LOGICYN Digital Solutions" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(/LOGICYN/);
});

test("every page sends the security headers", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  expect(res.headers()["x-powered-by"]).toBeUndefined();
});

test("home page sections appear in order", async ({ page }) => {
  await page.goto("/");
  const headings = await page.getByRole("heading", { level: 2 }).allTextContents();
  const order = [
    "Digital solutions for every stage of your business",
    "Built from scratch, live and in use",
    "A partner who cares about your results, not just the code",
    "From first conversation to launch in five clear steps",
    "Let's build something that moves your business forward.",
  ];
  expect(headings.filter((h) => order.includes(h))).toEqual(order);
});

test("Explore Services goes to the services page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore Services" }).click();
  await expect(page).toHaveURL("/services");
});
