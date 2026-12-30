import { defineConfig } from "./app/config/schema.ts";

/** Shared build settings. Add public destinations only when a host exists. */
export default defineConfig({
  targets: { web: { port: 4174 } },
  deployments: {},
});
