/**
 * Public quote boundary. Hosts supply numbers in cents and receive a typed
 * result. Keep device APIs, network requests and formatting in the host.
 */
import { checkI32, fail, type CoreError, type I32, type Result } from "@oxblood/core";
import { QuoteQuery, unitPriceCents } from "./quote.query.ts";

export { QuoteQuery, unitPriceCents };

/** Limit the cart size so all intermediate arithmetic fits a signed 32-bit integer. */
export const quantityLimit = 10_000;
/** Largest supported voucher, free shipping threshold or shipping fee, in cents. */
export const moneyLimit = 100_000_000;

/** Validate raw host input before passing branded integers to the query. */
export function quoteCart(quantity: number, voucher: number, threshold: number, fee: number): Result<I32, CoreError> {
  const count = checkI32(quantity);
  if (!count.ok || quantity < 1 || quantity > quantityLimit) {
    return fail("InvalidQuantity", `Choose a whole quantity from 1 to ${quantityLimit}.`);
  }
  const discount = checkI32(voucher);
  const minimum = checkI32(threshold);
  const shipping = checkI32(fee);
  if (!discount.ok || !minimum.ok || !shipping.ok ||
      [voucher, threshold, fee].some(value => value < 0 || value > moneyLimit)) {
    return fail("InvalidMoney", `Enter whole cents from 0 to ${moneyLimit}.`);
  }
  return QuoteQuery.handle(count.value, discount.value, minimum.value, shipping.value);
}

/** Return the receipt for a validated cart. Reuse the query so shipping is evaluated once. */
export function quoteReceipt(quantity: number, voucher: number, threshold: number, fee: number) {
  const total = quoteCart(quantity, voucher, threshold, fee);
  if (!total.ok) return total;
  const subtotal = quantity * unitPriceCents;
  const discount = Math.min(subtotal, voucher);
  return { ok: true, value: total.value, subtotal, discount, shipping: total.value - (subtotal - discount) } as const;
}
