type Destination = { target: "web"; kind: "host" | "edge"; hostname: string };
/** Public placement options for each independently planned environment. */
export type Deployments = Partial<
  Record<"preview" | "production", Destination>
>;

type Config = {
  app?: { name?: string; locale?: string };
  targets?: { web?: { port?: number } };
  deployments?: Deployments;
  testing?: { port?: number; startupTimeoutMs?: number };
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
  keys(input, ["app", "targets", "deployments", "testing"], "config");
  const { app = {}, targets = {}, deployments = {} } = input;
  keys(app, ["name", "locale"], "app");
  const { name = "Oxblood playground" } = app;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    /[\x00-\x1f\x7f]/.test(name)
  ) {
    throw new Error("app.name must be a single line of 1 to 100 characters");
  }
  const { locale = "en" } = app;
  if (typeof locale !== "string" || !/^[A-Za-z0-9-]+$/.test(locale)) {
    throw new Error("app.locale must be a language tag");
  }
  let language: string;
  try {
    language = new Intl.Locale(locale).toString();
  } catch {
    throw new Error("app.locale must be a language tag");
  }
  keys(targets, ["web"], "targets");
  const { web = {} } = targets;
  keys(web, ["port"], "targets.web");
  const { port = 4174 } = web;
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("targets.web.port must be an integer from 1 to 65535");
  }
  const { testing = {} } = input;
  keys(testing, ["port", "startupTimeoutMs"], "testing");
  const { port: testPort = 4194, startupTimeoutMs = 120_000 } = testing;
  if (
    !Number.isInteger(testPort) ||
    testPort < 1 ||
    testPort > 65535 ||
    testPort === port
  ) {
    throw new Error("testing.port must be a separate port from 1 to 65535");
  }
  if (
    !Number.isSafeInteger(startupTimeoutMs) ||
    startupTimeoutMs < 1 ||
    startupTimeoutMs > 2_147_483_647
  ) {
    throw new Error(
      "testing.startupTimeoutMs must be a positive 32-bit integer",
    );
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
    if (
      typeof host !== "string" ||
      host.length > 253 ||
      !/^[a-z0-9.-]+\.[a-z]{2,63}$/.test(host) ||
      host
        .split(".")
        .some((label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))
    ) {
      throw new Error(
        path +
          ".hostname must be a lowercase DNS name without protocol, port or path",
      );
    }
    if (seen.has(host))
      throw new Error("Use distinct preview and production hostnames");
    seen.add(host);
  }
  return {
    app: { name: name.trim(), locale: language },
    testing: { port: testPort, startupTimeoutMs },
    targets: { web: { port, output: "dist" } },
    deployments,
  };
}

/** Resolve a single explicit destination. Never fall back to production. */
export function plan(
  config: ReturnType<typeof defineConfig>,
  environment: string,
) {
  if (environment !== "preview" && environment !== "production") {
    throw new Error("Specify preview or production");
  }
  const destination = config.deployments[environment];
  if (!destination)
    throw new Error(
      "Configure deployments." + environment + " in config/deployments.ts",
    );
  return {
    environment,
    ...destination,
    artifact: config.targets.web.output,
    dryRun: true,
  };
}
