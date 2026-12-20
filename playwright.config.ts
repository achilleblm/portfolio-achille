import { defineConfig, devices } from "@playwright/test";

// End-to-end tests run against the production build (`next start`).
// CI installs Playwright's Chromium; locally you can point CHROME_PATH to an installed Chrome.
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: "http://localhost:3123",
    trace: "retain-on-failure",
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "npx next start -p 3123", url: "http://localhost:3123", reuseExistingServer: !process.env.CI, timeout: 60_000 },
});
