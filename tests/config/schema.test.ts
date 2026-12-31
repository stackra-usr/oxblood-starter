import assert from "node:assert/strict";
import { test } from "node:test";
import { defineConfig, plan } from "@oxblood/cli/config";

test("a local build needs no provider or deployment account", () => {
  const config = defineConfig();
  assert.equal(config.targets.web.port, 4174);
  assert.throws(() => plan(config, "production"), /Configure/);
  assert.throws(() => plan(config, "other"), /Specify/);
});

test("static edge and host destinations reuse the same build", () => {
  const config = defineConfig({
    deployments: {
      preview: { target: "web", kind: "host", hostname: "preview.example.org" },
      production: { target: "web", kind: "edge", hostname: "shop.example.org" },
    },
  });
  assert.equal(plan(config, "preview").artifact, "dist");
  assert.deepEqual(plan(config, "production"), {
    target: "web",
    environment: "production",
    kind: "edge",
    hostname: "shop.example.org",
    artifact: "dist",
    dryRun: true,
  });
});

test("unsupported targets, invalid settings and ambiguous placements fail closed", () => {
  const dest = {
    target: "web",
    kind: "edge",
    hostname: "example.org",
  } as const;
  for (const value of [
    { targets: { mobile: true } },
    { targets: { web: { port: 0 } } },
    { deployments: { preview: dest, production: dest } },
    ...[
      { hostname: "https://example.org" },
      { kind: "worker" },
      { token: "secret" },
    ].map((change) => ({ deployments: { preview: { ...dest, ...change } } })),
  ])
    assert.throws(() =>
      defineConfig(value as Parameters<typeof defineConfig>[0]),
    );
});

test("application names are trimmed and must fit one line", () => {
  assert.equal(defineConfig({ app: { name: "  Shop  " } }).app.name, "Shop");
  for (const name of ["  ", "line\nbreak", "x".repeat(101)]) {
    assert.throws(() => defineConfig({ app: { name } }), /app.name/);
  }
});

test("document language is canonical and safe to use in HTML", () => {
  assert.equal(defineConfig({ app: { locale: "en-gb" } }).app.locale, "en-GB");
  for (const locale of ["en_US", 'en" onclick="', "x"]) {
    assert.throws(() => defineConfig({ app: { locale } }), /app.locale/);
  }
});

test("the test server uses a separate port and a bounded timeout", () => {
  assert.throws(
    () => defineConfig({ testing: { port: 4174 } }),
    /testing.port/,
  );
  assert.throws(
    () => defineConfig({ testing: { startupTimeoutMs: 0 } }),
    /startupTimeoutMs/,
  );
  assert.equal(defineConfig({ testing: { port: 5100 } }).testing.port, 5100);
});
