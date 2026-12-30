import { defineConfig } from "@playwright/test";

const ci = Boolean(process.env.CI);
const baseURL = "http://127.0.0.1:4194";
const executablePath = process.env.CHROMIUM_PATH;

/**
 * Exercise a fresh production bundle on an isolated port. Never reuse a dev
 * server, which could hide a missing asset or a broken production import.
 */
export default defineConfig({
  testDir: "./e2e",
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
  webServer: {
    cwd: import.meta.dirname,
    command: "vite build && vite preview --port 4194 --strictPort",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
