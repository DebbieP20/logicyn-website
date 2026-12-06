import { expect, test } from "@playwright/test";

test("Our Work lists TeamVory as an independent project and opens its page", async ({ page }) => {
  await page.goto("/our-work");
  await expect(page.getByText("Independent project")).toBeVisible();
  await page.getByRole("link", { name: /TeamVory/ }).click();
  await expect(page).toHaveURL("/our-work/teamvory");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("TeamVory");
  for (const h of ["The challenge", "The solution", "What it does", "A closer look"]) {
    await expect(page.getByRole("heading", { name: h })).toBeVisible();
  }
});

test("the project's live site opens in a new tab, with no code link", async ({ page }) => {
  await page.goto("/our-work/teamvory");
  const live = page.getByRole("link", { name: /Visit the live site/ });
  await expect(live).toHaveAttribute("href", "https://teamvory.vercel.app");
  await expect(live).toHaveAttribute("target", "_blank");
  await expect(page.getByRole("link", { name: /View the code/ })).toHaveCount(0);
});

test("the project page in Spanish", async ({ page }) => {
  await page.goto("/es/nuestro-trabajo/teamvory");
  await expect(page.getByText("Proyecto independiente")).toBeVisible();
  await expect(page.getByRole("heading", { name: "El reto" })).toBeVisible();
  await page.getByRole("link", { name: "Todos los proyectos" }).click();
  await expect(page).toHaveURL("/es/nuestro-trabajo");
});

test("TeamVory appears only on Our Work, not on the home page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("main")).not.toContainText("TeamVory");
  await page.goto("/services");
  await expect(page.getByRole("main")).not.toContainText("TeamVory");
});

test("an unknown project shows the 404 page", async ({ page }) => {
  const res = await page.goto("/our-work/not-a-project");
  expect(res?.status()).toBe(404);
});

test("Café Nogal is shown as a concept, with a link to the live site", async ({ page }) => {
  await page.goto("/our-work");
  const card = page.getByRole("link", { name: /Café Nogal/ });
  await expect(card).toContainText("Concept");
  await card.click();
  await expect(page).toHaveURL("/our-work/cafe-nogal");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Café Nogal");
  await expect(page.getByRole("link", { name: /Visit the live site/ })).toHaveAttribute("href", "https://cafe-nogal.vercel.app");
  await page.goto("/es/nuestro-trabajo/cafe-nogal");
  await expect(page.getByText("Concepto")).toBeVisible();
});

test("Lirio Hair Studio is shown as a concept, with a link to the live site", async ({ page }) => {
  await page.goto("/our-work");
  const card = page.getByRole("link", { name: /Lirio Hair Studio/ });
  await expect(card).toContainText("Concept");
  await card.click();
  await expect(page).toHaveURL("/our-work/lirio-hair-studio");
  await expect(page.getByRole("link", { name: /Visit the live site/ })).toHaveAttribute("href", "https://lirio-hair-studio.vercel.app");
  await page.goto("/es/nuestro-trabajo/lirio-hair-studio");
  await expect(page.getByRole("heading", { name: "El reto" })).toBeVisible();
});
