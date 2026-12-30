/**
 * Workspace command entry
 *
 * Resolve tools from the project's lockfile. Startup and inspection must
 * work before dependencies exist, so load build tools only on demand.
 */
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../../..");
process.chdir(root);
const require = createRequire(import.meta.url);
const [command, ...args] = process.argv.slice(2);
const tools = {
  typescript: "bin/tsc",
  "@playwright/test": "cli.js",
  vite: "bin/vite.js",
};

/** Invoke the local binary without a shell and propagate CI failures. */
function run(tool: keyof typeof tools | "node", ...options: string[]) {
  if (tool !== "node") {
    options.unshift(
      resolve(dirname(require.resolve(tool + "/package.json")), tools[tool]),
    );
  }
  const child = spawnSync(process.execPath, options, { stdio: "inherit" });
  if (child.error) throw child.error;
  if (child.status !== 0) process.exit(child.status ?? 1);
}

function test() {
  run("node", "--test", "packages/*/src/**/__tests__/*.test.ts");
}

function build() {
  run("typescript", "--noEmit");
  run("vite", "build", "--config", "packages/cli/src/web.ts");
}

async function main() {
  if (command !== "plan" && args.length)
    throw new Error("Unexpected arguments");
  switch (command) {
    case "start":
    case "dev":
      if (command === "start") await import("./start.ts");
      return run("vite", "--config", "packages/cli/src/web.ts");
    case "build":
      return build();
    case "preview":
    case "preview:test": {
      const { default: config } = await import("../../../oxblood.config.ts");
      const port =
        command === "preview:test"
          ? config.testing.port
          : config.targets.web.port;
      return run(
        "vite",
        "preview",
        "--config",
        "packages/cli/src/web.ts",
        "--port",
        String(port),
        "--strictPort",
      );
    }
    case "typecheck":
      return run("typescript", "--noEmit");
    case "test":
      return test();
    case "check":
      test();
      return build();
    case "test:e2e":
      return run(
        "@playwright/test",
        "test",
        "--config",
        "packages/cli/src/playwright.config.ts",
      );
    case "inspect":
    case "plan": {
      const { default: config } = await import("../../../oxblood.config.ts");
      if (command === "plan" && args.length !== 1)
        throw new Error("Expected one environment");
      const { plan } = await import("./schema.ts");
      console.log(
        JSON.stringify(
          command === "plan" ? plan(config, args[0]!) : config,
          null,
          2,
        ),
      );
      return;
    }
    case "doctor": {
      const { default: config } = await import("../../../oxblood.config.ts");
      const missing = Object.keys(tools).filter((name) => {
        try {
          require.resolve(name + "/package.json");
          return false;
        } catch {
          return true;
        }
      });
      const ok =
        Number(process.versions.node.split(".")[0]) >= 24 &&
        missing.length === 0;
      console.log(
        JSON.stringify({
          ok,
          node: process.version,
          missing,
          targets: Object.keys(config.targets),
        }),
      );
      if (!ok) process.exitCode = 1;
      return;
    }
    case undefined:
    case "--help":
      console.log(
        "oxblood start | dev | build | preview | typecheck | test | test:e2e | check | doctor | inspect | plan <preview|production>",
      );
      return;
    default:
      throw new Error("Unknown command. Run npm run oxblood -- --help");
  }
}

main().catch((error) => {
  console.error(JSON.stringify({ error: error.message }));
  process.exitCode = 1;
});
