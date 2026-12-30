import config from "../oxblood.config.ts";
import { defineConfig } from "vite";

const port = Number(process.env.PORT ?? config.targets.web.port);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

/**
 * Serve the app locally and emit a self-contained static site for any URL prefix.
 * Vite fingerprints imported assets. Only expose dist/ on a static host.
 */
export default defineConfig({
  base: "./",
  appType: "mpa",
  server: { host: "127.0.0.1", port, strictPort: process.env.PORT !== undefined },
  preview: { host: "127.0.0.1", port, strictPort: true },
  build: {
    target: "baseline-widely-available",
    outDir: "dist",
    minify: true,
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: true,
  },
});
