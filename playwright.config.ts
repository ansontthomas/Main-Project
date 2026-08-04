import {
  defineConfig,
  devices,
} from "@playwright/test";

import * as dotenv from "dotenv";
import * as path from "node:path";
import * as os from "node:os";

dotenv.config({
  path: path.resolve(process.cwd(), "env/.env"),
});

if (!process.env.BASE_URL) {
  throw new Error(
    "BASE_URL is missing from env/.env"
  );
}

if (!process.env.APP_PATH) {
  throw new Error(
    "APP_PATH is missing from env/.env"
  );
}

export default defineConfig({
  testDir: "./testAssets/tests",

  globalSetup: "./utils/globalSetup.ts",

  fullyParallel: false,

  workers: 1,

  timeout: 60_000,

  expect: {
    timeout: 10_000,
  },

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 1 : 0,

  reporter: [
    [
      "list",
    ],

    [
      "html",
      {
        outputFolder: "playwright-report",
        open: "always",
      },
    ],

    [
      "allure-playwright",
      {
        resultsDir: "allure-results",
        detail: true,
        suiteTitle: true,

        environmentInfo: {
          environment:
            process.env.TEST_ENV ?? "SAPUI5 Demo",
          base_url: process.env.BASE_URL,
          operating_system: os.platform(),
          os_release: os.release(),
          node_version: process.version,
        },
      },
    ],
  ],

  use: {
    baseURL: process.env.BASE_URL,

    headless: true,

    actionTimeout: 15_000,

    navigationTimeout: 30_000,

    screenshot: "only-on-failure",

    video: "retain-on-failure",

    trace: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      retries: 1,

      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  outputDir: "test-results",
});