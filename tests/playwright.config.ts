/** Apply framework defaults to the project's isolated browser test server. */
import { browserTests } from "@oxblood/cli/testing";
import config from "../oxblood.config.ts";

export default browserTests(config);
