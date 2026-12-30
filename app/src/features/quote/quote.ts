import { moneyLimit, quantityLimit, quoteCart } from "@oxblood/commerce/quote";

/**
 * Bind the quote form and render the initial cart once the document is ready.
 * Only query inside this feature. Commerce owns validation and arithmetic.
 * Keep money in integer cents until the final display conversion.
 */
export function mountQuote(root: HTMLElement) {
  const form = root.querySelector("form")!;
  const total = root.querySelector("output")!;
  const json = root.querySelector("pre")!;
  for (const input of form.querySelectorAll("input")) {
    input.max = String(input.name === "quantity" ? quantityLimit : moneyLimit);
  }

  /** Empty inputs produce NaN so the same commerce validation runs on every host. */
  function renderQuote() {
    const read = (name: string) =>
      form.querySelector<HTMLInputElement>(`[name="${name}"]`)!.valueAsNumber;
    const result = quoteCart(
      read("quantity"),
      read("voucher"),
      read("threshold"),
      read("fee"),
    );
    total.value = result.ok ? (result.value / 100).toFixed(2) : "—";
    json.textContent = result.ok
      ? JSON.stringify(result, null, 2)
      : result.error.message;
  }

  form.addEventListener("input", renderQuote);
  // The browser restores default values after dispatching the reset event.
  form.addEventListener("reset", () => setTimeout(renderQuote, 0));
  form.addEventListener("submit", (event) => event.preventDefault());
  renderQuote();
}
