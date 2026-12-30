type Destination = { target: "web"; kind: "host" | "edge"; hostname: string };
type Config = {
  targets?: { web?: { port?: number } };
  deployments?: Partial<Record<"preview" | "production", Destination>>;
};

function keys(value: unknown, allowed: string[], path: string) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${path} must be an object`);
  }
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) throw new Error(`Unsupported ${path}.${key}`);
  }
}

/** Validate the same public contract in Vite and the offline deployment planner. */
export function defineConfig(input: Config = {}) {
  keys(input, ["targets", "deployments"], "config");
  const { targets = {}, deployments = {} } = input;
  keys(targets, ["web"], "targets");
  const { web = {} } = targets;
  keys(web, ["port"], "targets.web");
  const { port = 4174 } = web;
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("targets.web.port must be an integer from 1 to 65535");
  }
  keys(deployments, ["preview", "production"], "deployments");
  const seen = new Set<string>();
  for (const [env, entry] of Object.entries(deployments)) {
    const path = "deployments." + env;
    keys(entry, ["target", "kind", "hostname"], path);
    if (entry.target !== "web" || !["host", "edge"].includes(entry.kind)) {
      throw new Error(path + " requires target web and kind host or edge");
    }
    const host = entry.hostname;
    if (typeof host !== "string" || host.length > 253 ||
        !/^[a-z0-9.-]+\.[a-z]{2,63}$/.test(host) ||
        host.split(".").some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) {
      throw new Error(path + ".hostname must be a lowercase DNS name without protocol, port or path");
    }
    if (seen.has(host)) throw new Error("Use distinct preview and production hostnames");
    seen.add(host);
  }
  return { targets: { web: { port, output: "app/dist" } }, deployments };
}

/** Resolve a single explicit destination. Never fall back to production. */
export function plan(config: ReturnType<typeof defineConfig>, environment: string) {
  if (environment !== "preview" && environment !== "production") {
    throw new Error("Specify preview or production");
  }
  const destination = config.deployments[environment];
  if (!destination) throw new Error("Configure deployments." + environment + " in oxblood.config.ts");
  return { environment, ...destination, artifact: config.targets.web.output, dryRun: true };
}
