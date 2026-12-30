import { env } from "../packages/cli/src/environment.ts";

/**
 * Build targets
 * -------------
 * Each target describes an artifact the starter can actually produce.
 * The web build emits portable static files in dist. Choose where to
 * publish those files separately in deployments.ts.
 */
export default {
  /**
   * Web server
   *
   * PORT selects the loopback port for local development and preview.
   * Use a whole number from 1 through 65535. Leave it unset to allow the
   * development server to try the next free port when 4174 is occupied.
   * This setting has no effect on the public HTTPS endpoint.
   */
  web: { port: Number(env("PORT") ?? 4174) },
};
