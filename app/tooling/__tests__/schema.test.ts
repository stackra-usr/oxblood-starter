import assert from "node:assert/strict";
import { test } from "node:test";
import { defineConfig, plan } from "../schema.ts";

test("a local build needs no provider or deployment account", () => {
  const config = defineConfig();
  assert.equal(config.targets.web.port, 4174);
  assert.throws(() => plan(config, "production"), /Configure/);
  assert.throws(() => plan(config, "other"), /Specify/);
});

test("static edge and host destinations reuse the same build", () => {
  const config = defineConfig({ deployments: {
    preview: { target: "web", kind: "host", hostname: "preview.example.org" },
    production: { target: "web", kind: "edge", hostname: "shop.example.org" },
  } });
  assert.equal(plan(config, "preview").artifact, "app/dist");
  assert.deepEqual(plan(config, "production"), {
    target: "web", environment: "production", kind: "edge",
    hostname: "shop.example.org", artifact: "app/dist", dryRun: true,
  });
});

test("unsupported targets, invalid settings and ambiguous placements fail closed", () => {
  const dest = { target: "web", kind: "edge", hostname: "example.org" } as const;
  for (const value of [
    { targets: { mobile: true } }, { targets: { web: { port: 0 } } },
    { deployments: { preview: dest, production: dest } },
    ...[{ hostname: "https://example.org" }, { kind: "worker" }, { token: "secret" }]
      .map(change => ({ deployments: { preview: { ...dest, ...change } } })),
  ]) assert.throws(() => defineConfig(value as Parameters<typeof defineConfig>[0]));
});

test("application names are trimmed and must fit one line", () => {
  assert.equal(defineConfig({ app: { name: "  Shop  " } }).app.name, "Shop");
  for (const name of ["  ", "line\nbreak", "x".repeat(101)]) {
    assert.throws(() => defineConfig({ app: { name } }), /app.name/);
  }
});
