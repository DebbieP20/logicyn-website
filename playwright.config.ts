import { mkdirSync, rmSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";
import { EMAIL_FILE, TEST_INBOX } from "./e2e/helpers";

// Emails the site sends during the tests are written to a file instead (see e2e/helpers.ts).
if (!process.env.TEST_WORKER_INDEX) {
  mkdirSync(".playwright", { recursive: true });
  rmSync(EMAIL_FILE, { force: true });
}

// Browser tests run against a production build (`npm run build` first), on
// port 3100 so they never clash with `npm run dev` on port 3000.
export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: "http://localhost:3100", trace: "on-first-retry" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run start -- --port 3100",
    url: "http://localhost:3100",
    reuseExistingServer: false,
    env: {
      EMAIL_CAPTURE_FILE: EMAIL_FILE,
      INQUIRY_INBOX: TEST_INBOX,
      // The tests send the form many times and instantly; don't let the spam limits block them.
      RATE_LIMITS: "off",
      MIN_FILL_TIME: "off",
    },
  },
});
