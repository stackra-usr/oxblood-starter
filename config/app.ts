import { env } from "../app/tooling/environment.ts";

/**
 * Application identity
 * --------------------
 * These settings are public. Vite embeds them in the built HTML so the page
 * has a descriptive title even before JavaScript loads.
 */
export default {
  /**
   * Application name
   *
   * Appears after the page name in the browser tab. Set APP_NAME to brand a
   * deployment without changing the npm workspace name or package imports.
   * Rebuild the site after changing this value.
   */
  name: env("APP_NAME") ?? "Oxblood playground",
};
