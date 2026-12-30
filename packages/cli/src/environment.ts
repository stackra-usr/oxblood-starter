import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";

function readDefaults() {
  try {
    return parseEnv(
      readFileSync(new URL("../../../.env", import.meta.url), "utf8"),
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw error;
  }
}

const defaults = readDefaults();

/**
 * Public overrides
 *
 * Prefer the invoking shell or CI environment over local defaults. Never
 * merge the entire environment into the browser bundle or inspection output.
 */
export function env(
  key: "APP_NAME" | "PORT" | "E2E_PORT" | "APP_LOCALE",
): string | undefined {
  return process.env[key] ?? defaults[key];
}
