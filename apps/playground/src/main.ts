/**
 * @layer test
 * @owner framework
 * @status reference
 *
 * Exercise the same TypeScript query as the generated starter.
 */
import { i32 } from "../../../packages/core/src/index.ts";
import { QuoteQuery } from "../../../examples/quote.query.ts";

const form = document.querySelector("form")!;
const total = document.querySelector("output")!;
const json = document.querySelector("pre")!;
function quote() {
  if (!form.checkValidity()) {
    total.value = "—";
    json.textContent = "Use whole numbers within the allowed ranges.";
    return;
  }
  const data = new FormData(form);
  const read = (name: string) => i32(Number(data.get(name)));
  const result = QuoteQuery.handle(read("quantity"), read("voucher"), read("threshold"), read("fee"));
  total.value = result.ok ? (result.value / 100).toFixed(2) : "—";
  json.textContent = JSON.stringify(result, null, 2);
}
form.addEventListener("input", quote);
form.addEventListener("reset", () => setTimeout(quote, 0));
form.addEventListener("submit", event => event.preventDefault());
quote();
