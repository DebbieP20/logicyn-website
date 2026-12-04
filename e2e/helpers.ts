import { readFile } from "node:fs/promises";
import { expect } from "@playwright/test";

export const EMAIL_FILE = ".playwright/emails.jsonl";
export const TEST_INBOX = "inbox@logicyn.test";

export type CapturedEmail = { to: string; subject: string; text: string; replyTo?: string };

async function emails(): Promise<CapturedEmail[]> {
  const lines = (await readFile(EMAIL_FILE, "utf8").catch(() => "")).split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l) as CapturedEmail);
}

/** Waits for the inquiry email from this visitor (their address is the Reply-To). */
export async function waitForInquiry(from: string): Promise<CapturedEmail> {
  let found: CapturedEmail | undefined;
  await expect
    .poll(async () => (found = (await emails()).find((e) => e.replyTo === from)) !== undefined, {
      timeout: 10_000,
      message: `inquiry email from ${from}`,
    })
    .toBe(true);
  return found!;
}

export async function hasInquiryFrom(from: string) {
  return (await emails()).some((e) => e.replyTo === from);
}

/** A unique address per test run, so tests don't see each other's emails. */
export function uniqueEmail(label: string) {
  return `${label}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}@example.com`;
}
