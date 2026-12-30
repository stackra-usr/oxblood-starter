import config from "../../../oxblood.config.ts";
import { defineConfig } from "@playwright/test";

const ci = Boolean(process.env.CI);
const baseURL = `http://127.0.0.1:${config.testing.port}`;
const executablePath = process.env.CHROMIUM_PATH;

/**
 * Exercise a fresh production bundle on an isolated port. Never reuse a dev
 * server, which could hide a missing asset or a broken production import.
 */
export default defineConfig({
  testDir: "../../../tests/e2e",
  /** Fail CI on focused tests or unstable retries so a partial run cannot pass. */
  forbidOnly: ci,
  failOnFlakyTests: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? [["github"], ["list"]] : "list",
  use: {
    baseURL,
    browserName: "chromium",
    launchOptions: executablePath ? { executablePath } : {},
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  /** Build first and use an isolated port so a running dev server cannot mask errors. */
  webServer: {
    cwd: process.cwd(),
    command: `node packages/cli/src/index.ts build && node packages/cli/src/index.ts preview:test`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: config.testing.startupTimeoutMs,
  },
});
