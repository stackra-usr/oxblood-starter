/** Pricing boundaries shared by every host. Run pnpm test:quote after changing a rule. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { checkI32, i32, ok } from "@oxblood/core";
import { QuoteQuery, quoteCart, quoteReceipt } from "../index.ts";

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

test("host inputs are checked before the shared calculation", () => {
  assert.deepEqual(quoteCart(2, 100, 5000, 600), ok(4100));
  for (const quantity of [NaN, 0, 1.5, 10001]) {
    const result = quoteCart(quantity, 100, 5000, 600);
    assert.equal(result.ok, false);
    if (!result.ok) assert.equal(result.error.kind, "InvalidQuantity");
  }
  for (const value of [NaN, -1, 0.1, 100_000_001]) {
    assert.equal(quoteCart(1, value, 5000, 600).ok, false);
    assert.equal(quoteCart(1, 0, value, 600).ok, false);
    assert.equal(quoteCart(1, 0, 5000, value).ok, false);
  }
});

test("the receipt caps vouchers and uses the same totals as the public query", () => {
  for (const [, quantity, voucher, threshold, fee, total] of cases) {
    const receipt = quoteReceipt(quantity, voucher, threshold, fee);
    assert.ok(receipt.ok);
    assert.equal(receipt.value, total);
    assert.ok(receipt.discount <= receipt.subtotal);
    assert.equal(receipt.subtotal - receipt.discount + receipt.shipping, total);
  }
  assert.deepEqual(quoteReceipt(0, 0, 5000, 600), quoteCart(0, 0, 5000, 600));
});
