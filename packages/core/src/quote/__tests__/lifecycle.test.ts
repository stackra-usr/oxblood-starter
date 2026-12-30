/** Exercise the local job directly without a scheduler or event broker. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { RefreshQuote } from "../quote.lifecycle.ts";

test("the job produces a quote event for valid quantities", () => {
  assert.deepEqual(RefreshQuote.run(2), { type: "cart.quoted", total: 4100 });
});
test("the job rejects invalid quantities before computing a quote", () => {
  for (const quantity of [-1, 0, 2.5, NaN, 10001]) assert.equal(RefreshQuote.run(quantity), null);
});
