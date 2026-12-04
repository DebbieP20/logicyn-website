import { expect, test } from "@playwright/test";
import { TEST_INBOX, hasInquiryFrom, uniqueEmail, waitForConfirmation, waitForInquiry } from "./helpers";

test("an empty form shows a message for each required field", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText("Please check the highlighted fields.");
  await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
  // Name, email and project description.
  await expect(page.getByText("Please fill this in.")).toHaveCount(3);
  await expect(page.getByText("Please choose an option.")).toBeVisible();
});

test("a wrong email keeps everything typed and explains the problem", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Jane Smith");
  await page.getByLabel("Email").fill("jane-at-example");
  await page.getByLabel("What do you need?").selectOption("website-redesign");
  await page.getByLabel("Tell us about your project").fill("We need a new look.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter a valid email, like name@example.com.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Jane Smith");
  await expect(page.getByLabel("Tell us about your project")).toHaveValue("We need a new look.");
});

test("sending an inquiry emails the business, with Reply going to the visitor", async ({ page }) => {
  const email = uniqueEmail("jane");
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Jane Smith");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Business name").fill("Harbor Bakery");
  await page.getByLabel("Current website").fill("harborbakery.com");
  await page.getByLabel("What do you need?").selectOption("e-commerce");
  await page.getByLabel("Tell us about your project").fill("We'd like to sell cakes online for pickup.");
  await page.getByLabel("Estimated budget").selectOption("1k-3k");
  await page.getByLabel("When would you like to start?").selectOption("1-month");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByRole("heading", { name: "Thank you! Your message was sent." })).toBeVisible();
  const sent = await waitForInquiry(email);
  expect(sent.to).toBe(TEST_INBOX);
  expect(sent.subject).toBe("New project inquiry: Jane Smith (Harbor Bakery) · E-commerce Development");
  expect(sent.text).toContain("Current website: https://harborbakery.com");
  expect(sent.text).toContain("Budget: $1,000 – $3,000");
  expect(sent.text).toContain("Timeline: Within a month");
  expect(sent.text).toContain("We'd like to sell cakes online for pickup.");
  expect(sent.html).toContain("Reply to Jane");

  // The visitor gets a designed confirmation, without their message in it.
  const confirmation = await waitForConfirmation(email);
  expect(confirmation.subject).toBe("We received your message · LOGICYN Digital Solutions");
  expect(confirmation.replyTo).toBe(TEST_INBOX);
  expect(confirmation.fromName).toBe("LOGICYN Digital Solutions");
  expect(confirmation.html).toContain("Hi Jane,");
  expect(confirmation.html).toContain("about Online Stores");
  expect(confirmation.html).not.toContain("sell cakes");

  await page.getByRole("button", { name: "Send another message" }).click();
  await expect(page.getByLabel("Full name")).toHaveValue("");
});

test("coming from a service page, that service is already chosen", async ({ page }) => {
  await page.goto("/services/web-applications");
  await page.getByRole("main").getByRole("link", { name: /Start a Project/ }).click();
  await expect(page).toHaveURL("/contact?service=web-applications");
  await expect(page.getByLabel("What do you need?")).toHaveValue("web-applications");
});

test("the Spanish form works in Spanish, and the email says so", async ({ page }) => {
  const email = uniqueEmail("ana");
  await page.goto("/es/contacto?service=website-redesign");
  await expect(page.getByLabel("¿Qué necesitas?")).toHaveValue("website-redesign");
  await page.getByRole("button", { name: "Enviar mensaje" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText("Revisa los campos marcados.");
  await page.getByLabel("Nombre completo").fill("Ana López");
  await page.getByLabel("Correo electrónico").fill(email);
  await page.getByLabel("Cuéntanos sobre tu proyecto").fill("Mi sitio está viejo.");
  await page.getByRole("button", { name: "Enviar mensaje" }).click();
  await expect(page.getByRole("heading", { name: "¡Gracias! Tu mensaje fue enviado." })).toBeVisible();
  const sent = await waitForInquiry(email);
  expect(sent.text).toContain("(Spanish)");
  expect(sent.subject).toContain("Website Redesign");
  const confirmation = await waitForConfirmation(email);
  expect(confirmation.subject).toBe("Recibimos tu mensaje · LOGICYN Digital Solutions");
  expect(confirmation.html).toContain("Hola, Ana:");
  expect(confirmation.html).toContain("sobre Rediseño web");
});

test("a bot that fills the hidden field is told it worked, but nothing is sent", async ({ page }) => {
  const email = uniqueEmail("bot");
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Bot");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("What do you need?").selectOption("other");
  await page.getByLabel("Tell us about your project").fill("Buy cheap stuff");
  await page.locator("#company").fill("Spam Inc", { force: true });
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("heading", { name: "Thank you! Your message was sent." })).toBeVisible();
  await page.waitForTimeout(500);
  expect(await hasInquiryFrom(email)).toBe(false);
  // …and the address typed in gets nothing either.
  const { readFile } = await import("node:fs/promises");
  expect(await readFile(".playwright/emails.jsonl", "utf8").catch(() => "")).not.toContain(email);
});

test("the About page has the mission and values", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("About LOGICYN");
  await expect(page.getByRole("heading", { name: "Our mission" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What we believe in" })).toBeVisible();
  await page.goto("/es/nosotros");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sobre LOGICYN");
});
