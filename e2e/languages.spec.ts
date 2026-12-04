import { expect, type Page, test } from "@playwright/test";

/** On phones the menu links are inside the menu; open it first. */
async function openMenu(page: Page, label = "Open menu") {
  const menu = page.getByRole("button", { name: label });
  if (await menu.isVisible()) await menu.click();
}

test("the Spanish home page is in Spanish, with lang=es", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Una forma más inteligente de hacer crecer tu negocio.");
  await expect(page.getByRole("main").getByRole("link", { name: /Empieza tu proyecto/ }).first()).toHaveAttribute("href", "/es/contacto");
  await expect(page.getByRole("link", { name: "Ver servicios" })).toHaveAttribute("href", "/es/servicios");
});

test("the language switch keeps you on the same page", async ({ page }) => {
  await page.goto("/services/website-redesign");
  await page.getByRole("navigation", { name: "Language" }).first().getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL("/es/servicios/rediseno-web");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rediseño de sitios web");

  await page.getByRole("navigation", { name: "Idioma" }).first().getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL("/services/website-redesign");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Website Redesign");
});

test("the Spanish menu uses Spanish addresses", async ({ page }) => {
  await page.goto("/es");
  await openMenu(page, "Abrir menú");
  await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Nosotros" }).click();
  await expect(page).toHaveURL("/es/nosotros");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sobre LOGICYN");
});

test("a Spanish service page links to the contact form with the service chosen", async ({ page }) => {
  await page.goto("/es/servicios/tiendas-en-linea");
  await expect(page.getByRole("heading", { name: "¿Hablamos de tu proyecto de tiendas en línea?" })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: /Empieza tu proyecto/ })).toHaveAttribute(
    "href",
    "/es/contacto?service=e-commerce",
  );
});

test("/en addresses and English words in Spanish addresses redirect to the proper one", async ({ page }) => {
  await page.goto("/en/about");
  await expect(page).toHaveURL("/about");
  await page.goto("/es/services");
  await expect(page).toHaveURL("/es/servicios");
});

test("unknown Spanish addresses show the Spanish 404 page with a 404 status", async ({ page }) => {
  const res = await page.goto("/es/no-existe");
  expect(res?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { name: "No encontramos esa página." })).toBeVisible();
});

test("each page tells search engines about its other language", async ({ page }) => {
  await page.goto("/services/automation-integrations");
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute("href", /\/es\/servicios\/automatizacion$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/services\/automation-integrations$/);
});
