import { define, ok, type I32, type Result } from "../packages/core/src/index.ts";

/**
 * Free shipping at or above the threshold; otherwise the configured fee.
 */
export const ShippingRule = define.rule({
  owner: "commerce",
  status: "stable",
  intent: "Free shipping at or above the threshold; otherwise the configured fee.",
  run(subtotalCents: I32, threshold: I32, fee: I32): Result<I32, never> {
    return ok((subtotalCents >= threshold ? 0 : fee) as I32);
  },
});
