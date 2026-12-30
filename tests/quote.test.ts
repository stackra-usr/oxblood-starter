import assert from "node:assert/strict";
import { test } from "node:test";
import { checkI32, i32, ok } from "../packages/core/src/index.ts";
import { QuoteQuery } from "../examples/quote.query.ts";

const cases = [
  ["default cart", 2, 100, 5000, 600, 4100],
  ["free shipping above the threshold", 3, 100, 5000, 600, 5300],
  ["free shipping exactly at the threshold", 3, 400, 5000, 600, 5000],
  ["one cent below the threshold", 3, 401, 5000, 600, 5599],
  ["oversized voucher leaves only the shipping fee", 1, 2000, 5000, 600, 600],
  ["custom shipping fee", 1, 0, 2500, 250, 2050],
] as const;

for (const [title, quantity, voucher, threshold, fee, expected] of cases) {
  test(title, () => {
    const result = QuoteQuery.handle(i32(quantity), i32(voucher), i32(threshold), i32(fee));
    assert.deepEqual(result, ok(expected));
  });
}

test("integer validation rejects fractional and out-of-range inputs", () => {
  assert.equal(checkI32(1.25).ok, false);
  assert.equal(checkI32(2 ** 31).ok, false);
});
