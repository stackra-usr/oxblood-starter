import { createServer } from "node:http";
import { quoteApi } from "./http.ts";

/** Standalone loopback host for testing the same API independently of the app. */
const port = Number(process.env.QUOTE_PORT ?? 8788);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid QUOTE_PORT");
const api = quoteApi(new URL("./policy.json", import.meta.url));
const server = createServer(api.handle);
server.listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/api/policy`));
function shutdown() {
  api.close();
  server.close();
}
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
