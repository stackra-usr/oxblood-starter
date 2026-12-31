import { env } from "@oxblood/cli/environment";

/**
 * Public page metadata
 * --------------------
 * Vite writes these settings into the initial HTML. Use plain text for
 * titles and descriptions. Never put credentials in public metadata.
 */
export default {
  /** Page-specific title. The application name follows it in browser tabs. */
  title: env("PAGE_TITLE") ?? "Cart quote",

  /** Describe the actual page for search results and link previews. */
  description: env("PAGE_DESCRIPTION") ??
    "Calculate a cart total and see how vouchers and shipping thresholds affect the price.",

  /** Absolute HTTPS page URL including its path. Leave empty for local and preview builds. */
  url: env("SITE_URL") ?? "",

  /** Optional public HTTPS image for rich link previews. Supply a real, crawlable image. */
  image: env("SOCIAL_IMAGE_URL") ?? "",

  /** Only opt in for a public release with a canonical URL. This is not access control. */
  indexable: env("SITE_INDEXABLE") ?? "false",
};
