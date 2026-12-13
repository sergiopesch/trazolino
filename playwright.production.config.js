import { defineConfig } from "@playwright/test";
import local from "./playwright.config.js";

if (!process.env.LLS_PRODUCTION_URL || !process.env.LLS_PRODUCTION_OUTPUT)
  throw new Error("Use npm run verify:production -- --url <origin> --commit <full SHA>.");

export default defineConfig({
  ...local,
  forbidOnly: true,
  // The published site only has the Christmas entry. Its tests use this
  // release's baseURL and never the side-by-side local regression servers.
  metadata: { christmasURL: process.env.LLS_PRODUCTION_URL },
  testMatch: ["christmas*.spec.js", "about.spec.js"],
  testIgnore: [],
  outputDir: `${process.env.LLS_PRODUCTION_OUTPUT}/artifacts`,
  reporter: [["list"], ["json", { outputFile: `${process.env.LLS_PRODUCTION_OUTPUT}/browser.json` }]],
  use: { ...local.use, baseURL: process.env.LLS_PRODUCTION_URL },
  webServer: undefined,
});
