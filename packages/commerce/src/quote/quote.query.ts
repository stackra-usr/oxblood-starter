import { handle, ok, type I32, type Result } from "@oxblood/core";
import { ShippingRule } from "./shipping.rule.ts";
/** Unit price used by both the calculation and the itemized receipt. */
export const unitPriceCents = 1800;

/**
 * Cart quote: quantity × unit price, minus voucher, plus shipping.
 */
export const QuoteQuery = handle.query({
  owner: "commerce",
  status: "stable",
  intent: "Cart quote: quantity × unit price, minus voucher, plus shipping.",
  route: "/v1/quote/{quantity}/{voucherCents}",
  handle(quantity: I32, voucherCents: I32, threshold: I32, fee: I32): Result<I32, never> {
    const net = Math.max(0, quantity * unitPriceCents - voucherCents) as I32;
    const shipping = ShippingRule.run(net, threshold, fee);
    return shipping.ok ? ok((net + shipping.value) as I32) : shipping;
  },
});
