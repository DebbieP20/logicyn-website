import { expect, test } from "@playwright/test";

test("before launch, search engines are asked not to list the site", async ({ page, request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /");
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("the sitemap lists every page with its Spanish version", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/services/website-redesign", "/our-work/teamvory", "/contact", "/privacy"]) {
    expect(xml).toContain(`${path}</loc>`);
  }
  expect(xml).toContain('hreflang="es"');
  expect(xml).toContain("/es/servicios/rediseno-web");
});

test("pages have a sharing picture and business details for search engines", async ({ page, request }) => {
  await page.goto("/services");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/og\/logicyn\.png$/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Services");
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data).toMatchObject({ "@type": "ProfessionalService", name: "LOGICYN Digital Solutions", knowsLanguage: ["en", "es"] });
  expect((await request.get("/og/logicyn.png")).status()).toBe(200);
});

test("the Privacy Policy explains what's collected, in both languages", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy Policy");
  await expect(page.getByRole("heading", { name: "Cookies" })).toBeVisible();
  await expect(page.getByText("This website doesn't use advertising or tracking cookies")).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: /Contact us/ }).click();
  await expect(page).toHaveURL("/contact");

  await page.goto("/es/privacidad");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de privacidad");
});

test("the Terms say projects are agreed in writing, in both languages", async ({ page }) => {
  await page.goto("/terms");
  await expect(page.getByRole("heading", { name: "Projects and quotes" })).toBeVisible();
  await page.goto("/es/terminos");
  await expect(page.getByRole("heading", { name: "Proyectos y cotizaciones" })).toBeVisible();
});

test("the contact form links to the Privacy Policy", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("main").getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy");
});
