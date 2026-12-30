import { defineConfig } from "./app/tooling/schema.ts";
import app from "./config/app.ts";
import targets from "./config/targets.ts";
import deployments from "./config/deployments.ts";

/**
 * Application configuration
 * -------------------------
 * Edit the corresponding file under config/ to change a setting. The web
 * build and CLI validate this same configuration before using it.
 * Run npm run --silent inspect to see the resolved public values.
 */
export default defineConfig({ app, targets, deployments });
