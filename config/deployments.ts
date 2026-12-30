import type { Deployments } from "../packages/cli/src/schema.ts";

/**
 * Deployment destinations
 * -----------------------
 * Leave this map empty for local development. Uncomment a destination and
 * replace its example hostname before running the corresponding plan.
 * A plan describes placement only. Credentials belong in the provider.
 */
export default {
  /**
   * Preview
   *
   * Use a separate DNS name for review builds. A host serves the static
   * web artifact directly from an origin. Omit protocols, ports and paths.
   */
  // preview: { target: "web", kind: "host", hostname: "preview.example.org" },
  /**
   * Production
   *
   * Choose edge for a CDN serving the same static files, or host for a
   * direct origin. Edge delivery does not enable Worker execution.
   * Production always requires an explicit plan request.
   */
  // production: { target: "web", kind: "edge", hostname: "shop.example.org" },
} satisfies Deployments;
