import { resolve } from "node:path";
import { web } from "@oxblood/cli/web";
import { mergeConfig, type Plugin } from "vite";
import { quoteApi } from "../services/quote/src/http.ts";
import config from "../oxblood.config.ts";

/** Serve public demo endpoints on the dev origin. Static releases have no API requirement. */
const localApi: Plugin = {
  name: "example-quote-api",
  configureServer(server) {
    const api = quoteApi(resolve(server.config.root, "services/quote/src/policy.json"));
    server.httpServer?.once("close", api.close);
    server.middlewares.use((req, res, next) => {
      if (req.url?.startsWith("/api/")) void api.handle(req, res);
      else next();
    });
  },
};

export default mergeConfig(web(config), {
  plugins: [localApi],
  server: { watch: { ignored: ["**/services/quote/src/policy.json"] } },
});
