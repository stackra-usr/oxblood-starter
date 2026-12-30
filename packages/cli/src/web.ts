import tailwindcss from "@tailwindcss/vite";
import config from "../../../oxblood.config.ts";
import { defineConfig } from "vite";
import { env } from "./environment.ts";

const { port } = config.targets.web;

/**
 * Serve the app locally and emit a self-contained static site for any URL prefix.
 * Vite fingerprints imported assets. Only expose dist/ on a static host.
 */
export default defineConfig({
  /** Insert the public name as text after Vite has processed HTML placeholders. */
  plugins: [
    tailwindcss(),
    {
      name: "oxblood-page-title",
      transformIndexHtml: {
        order: "post",
        handler(html) {
          const title = config.app.name
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;");
          return html
            .replace("<!--app-name-->", () => title)
            .replace('lang="en"', `lang="${config.app.locale}"`);
        },
      },
    },
  ],
  /** Keep asset URLs relative so one artifact works at the root or under a prefix. */
  base: "./",
  appType: "mpa",
  server: { host: "127.0.0.1", port, strictPort: env("PORT") !== undefined },
  preview: { host: "127.0.0.1", port, strictPort: true },
  build: {
    target: "baseline-widely-available",
    outDir: config.targets.web.output,
    minify: true,
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: true,
  },
});
