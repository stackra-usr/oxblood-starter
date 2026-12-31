import { moneyLimit } from "./index.ts";

/** Wire names are stable across the React screen and the trusted service. */
export const policyQuery = {
  key: "commerce.shipping.policy@1",
  invalidateOn: ["commerce.shipping.changed@1"],
  path: "/api/policy",
} as const;

/** Validate and project only the two public policy fields, both in cents. */
export function parsePolicy(value: unknown) {
  if (value && typeof value === "object" && "threshold" in value && "fee" in value) {
    const { threshold, fee } = value;
    if (typeof threshold === "number" && typeof fee === "number" &&
      [threshold, fee].every(n => Number.isInteger(n) && n >= 0 && n <= moneyLimit)) return {threshold, fee};
  }
  throw new Error("Invalid shipping policy");
}
