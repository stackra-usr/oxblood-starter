/**
 * Bootstrap a clean checkout with the same pnpm executable that started it.
 * Frozen installation rejects stale manifests and leaves the lockfile untouched.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../../..");
const pnpm = process.env.npm_execpath;
if (!pnpm || !process.env.npm_config_user_agent?.startsWith("pnpm/")) {
  throw new Error("Run pnpm start from the workspace root.");
}

if (!existsSync(resolve(root, "node_modules/.modules.yaml"))) {
  const install = spawnSync(process.execPath, [pnpm, "install", "--frozen-lockfile"], {
    cwd: root,
    stdio: "inherit",
  });
  if (install.error) throw install.error;
  if (install.status !== 0) process.exit(install.status ?? 1);
}
