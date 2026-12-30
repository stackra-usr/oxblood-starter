import { env } from "../packages/cli/src/environment.ts";

/**
 * Browser verification
 * --------------------
 * Playwright serves a fresh production build over loopback. It never reuses
 * a running server, which could make a test pass against yesterday's build.
 */
export default {
  /**
   * Preview port
   *
   * Set E2E_PORT when a second checkout runs tests on the same machine.
   * Choose a port different from the development port.
   */
  port: Number(env("E2E_PORT") ?? 4194),

  /**
   * Startup timeout
   *
   * Maximum time in milliseconds for type checking, bundling and starting
   * the preview server. Raise this for slow CI runners only.
   */
  startupTimeoutMs: 120_000,
};
