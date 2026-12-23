import { defineConfig } from "@playwright/test";

// The screen tests open the exported HTML files, the same way a person double-clicks them.
// Run "npm run export" first. "npm run check" does that for you.
export default defineConfig({
  testDir: "prototypes",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [["list"], ["junit", { outputFile: "test-results/screens.xml" }]] : "list",
  use: {
    // Playwright's own browser. Edge cannot be used: government policy blocks tests from controlling it.
    browserName: "chromium",
    locale: "en-CA",
    timezoneId: "America/Toronto",
    screenshot: "only-on-failure",
  },
});
