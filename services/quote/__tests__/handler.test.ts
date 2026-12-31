import { test } from "node:test";
import assert from "node:assert/strict";
import { handleQuote } from "../src/handler.ts";

function quote(search: string, method = "GET") {
  return handleQuote(new Request("https://example.org/api/quote?" + search, { method }));
}

test("server policy applies on both sides of free shipping", async () => {
  for (const [quantity, total] of [[2,4100],[3,5300]] as const) {
    const response = quote("quantity="+quantity+"&voucherCents=100");
    assert.equal(response.status,200);
    assert.equal((await response.json()).value,total);
    assert.equal(response.headers.get("cache-control"),"no-store");
  }
});

test("reject ambiguous requests and client-supplied shipping rules", () => {
  for (const query of ["","quantity=1.5","quantity=1&quantity=2","quantity=1&fee=0","quantity=1&total=0"]) {
    assert.equal(quote(query).status,400);
  }
  assert.equal(quote("quantity=0").status,422);
  assert.equal(quote("quantity=1","POST").status,405);
  assert.equal(handleQuote(new Request("https://example.org/")).status,404);
});
