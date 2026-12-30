import { mountQuote } from "./features/quote/quote.ts";

/**
 * Browser entry point
 *
 * Module scripts run after HTML parsing. Mount each feature once here and
 * keep event handlers, formatting and business rules in their owning modules.
 */
const quote = document.querySelector<HTMLElement>("[data-quote]");
if (!quote) throw new Error("Missing [data-quote] in app/index.html");
mountQuote(quote);
