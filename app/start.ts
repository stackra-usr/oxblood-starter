/**
 * Bootstrap a clean workspace using the package manager that invoked start.
 * Preserve existing installs, including local workspace links and offline caches.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const manager = process.env.npm_execpath;
const pnpm = process.env.npm_config_user_agent?.startsWith("pnpm/");
if (!manager) throw new Error("Start from the workspace root with npm start or pnpm start.");

if (!existsSync(resolve(root, "node_modules/vite/package.json"))) {
  const args = pnpm ? ["install", "--frozen-lockfile"] : ["ci", "--no-audit", "--no-fund"];
  const install = spawnSync(process.execPath, [manager, ...args], { cwd: root, stdio: "inherit" });
  if (install.error) throw install.error;
  if (install.status !== 0) process.exit(install.status ?? 1);
}

// Load Vite after installation so the first launch needs only Node and npm.
const { createServer } = await import("vite");
const server = await createServer({ root: import.meta.dirname });
await server.listen();
server.printUrls();
server.bindCLIShortcuts({ print: true });
