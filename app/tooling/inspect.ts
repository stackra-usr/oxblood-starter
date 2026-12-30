import { plan } from "./schema.ts";

try {
  const { default: config } = await import("../../oxblood.config.ts");
  const args = process.argv.slice(2);
  if (args.length && (args[0] !== "--plan" || args.length !== 2)) throw new Error("Expected one environment");
  const result = args.length ? plan(config, args[1]!) : config;
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(JSON.stringify({ error: (error as Error).message }));
  process.exitCode = 1;
}
