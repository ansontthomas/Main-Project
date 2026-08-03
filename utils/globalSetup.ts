import type { FullConfig } from "@playwright/test";
import * as fs from "node:fs";
import * as path from "node:path";

async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use?.baseURL;
  const appPath = process.env.APP_PATH;

  if (!baseURL) {
    throw new Error(
      "Global setup failed: BASE_URL is missing from env/.env"
    );
  }

  if (!appPath) {
    throw new Error(
      "Global setup failed: APP_PATH is missing from env/.env"
    );
  }

  const allureFolders = [
    "allure-results",
    "allure-report",
  ];

  for (const folder of allureFolders) {
    const folderPath = path.resolve(process.cwd(), folder);

    fs.rmSync(folderPath, {
      recursive: true,
      force: true,
    });
  }

  console.log(
    `Execution environment: ${process.env.TEST_ENV ?? "SAPUI5 Demo"}`
  );

  console.log(`Application URL: ${baseURL}${appPath}`);
}

export default globalSetup;