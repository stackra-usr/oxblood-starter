import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4194";

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL,
    browserName: "chromium",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    cwd: import.meta.dirname,
    command: "vite build && vite preview --port 4194 --strictPort",
    url: baseURL,
  },
});
