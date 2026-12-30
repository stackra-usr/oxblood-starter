import { emit, guard, schedule, checkI32, i32 } from "../packages/core/src/index.ts";
import { QuoteQuery } from "./quote.query.ts";

/** Reject fractional quantities and keep the example's multiplication within i32. */
export const Quantity = guard.check({
  accepts(value: number) {
    return checkI32(value).ok && value >= 1 && value <= 10_000;
  },
});

/** Describe a successful quote without sending data to an external broker. */
export const Quoted = emit.event({
  create(total: number) {
    return { type: "cart.quoted", total } as const;
  },
});

/** A local job handler. A host can invoke it on a timer or in response to a request. */
export const RefreshQuote = schedule.job({
  run(quantity: number) {
    if (!Quantity.accepts(quantity)) return null;
    const result = QuoteQuery.handle(i32(quantity), i32(100), i32(5000), i32(600));
    return result.ok ? Quoted.create(result.value) : null;
  },
});
