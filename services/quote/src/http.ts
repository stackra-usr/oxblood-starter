import type { IncomingMessage, ServerResponse } from "node:http";
import { readFileSync, watchFile, unwatchFile } from "node:fs";
import { randomUUID } from "node:crypto";
import { parsePolicy, policyQuery } from "@oxblood/commerce/policy";
import { handleQuote } from "./handler.ts";

/** Share one policy watcher per host. Release streams and timers at shutdown. */
export function quoteApi(path: string | URL) {
  const readPolicy = () => parsePolicy(JSON.parse(readFileSync(path, "utf8")));
  let policy = readPolicy();
  const listeners = new Set<ServerResponse>();

  /** Commit a valid policy first. Send only the public event name and occurrence ID. */
  const reload = () => {
    try {
      const next = readPolicy();
      if (next.fee === policy.fee && next.threshold === policy.threshold) return;
      policy = next;
      const message = `id: ${randomUUID()}\ndata: ${policyQuery.invalidateOn[0]}\n\n`;
      for (const res of listeners) if (!res.write(message)) res.destroy();
    } catch {
      console.warn("Invalid policy file. Keeping the previous settings.");
    }
  };
  watchFile(path, { interval: 500 }, reload);
  const heartbeat = setInterval(() => {
    for (const res of listeners) if (!res.write(": keepalive\n\n")) res.destroy();
  }, 15000).unref();

  /** Loopback demo only. Never put customer data on this public stream. */
  async function handle(req: IncomingMessage, res: ServerResponse) {
    try {
      if (req.url === "/api/events" && req.method === "GET") {
        if (listeners.size >= 64) { res.writeHead(503).end(); return; }
        res.writeHead(200, {"Content-Type":"text/event-stream","Cache-Control":"no-store","X-Accel-Buffering":"no"});
        listeners.add(res);
        res.on("close", () => listeners.delete(res));
        res.write("retry: 2500\n\n");
        return;
      }
      const response = handleQuote(new Request("http://localhost" + req.url, { method: req.method ?? "GET" }), policy);
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(await response.text());
    } catch {
      if (!res.headersSent) res.writeHead(400);
      res.end();
    }
  }

  return {
    handle,
    close() {
      clearInterval(heartbeat);
      unwatchFile(path, reload);
      for (const res of listeners) res.end();
      listeners.clear();
    },
  };
}
