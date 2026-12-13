import { defineConfig } from "@playwright/test";
import projects from "./config/browser-projects.json" with { type: "json" };

const classicURL = "http://127.0.0.1:5186";
const christmasURL = "http://127.0.0.1:5187";

export default defineConfig({
  metadata: { christmasURL },
  testDir: "./tests/browser",
  testIgnore: "production-recovery.spec.js",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 2,
  timeout: 45000,
  expect: { timeout: 10000 },
  outputDir: "output/playwright/results",
  reporter: [["list"], ["html", { outputFolder: "output/playwright/report", open: "never" }]],
  use: {
    baseURL: classicURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects,
  // The original suite stays on the original entry. Exercise the same
  // root path in both apps without adding any public test routes.
  webServer: [
    { command: "npm run dev -- --mode classic --host 127.0.0.1 --port 5186 --strictPort",
      url: classicURL, reuseExistingServer: false, timeout: 60000 },
    { command: "npm run dev -- --host 127.0.0.1 --port 5187 --strictPort",
      url: christmasURL, reuseExistingServer: false, timeout: 60000 },
  ],
});
