import { Quote } from "../features/quote/quote.tsx";

/** Introduce the pricing example and keep product-specific copy beside the feature. */
export function QuotePage() {
  return (
    <>
      <h1>Cart quote</h1>
      <p>
        Each item costs $18.00. Shipping is free when the discounted subtotal
        reaches the threshold.
      </p>
      <article data-quote aria-label="Cart calculator">
        <Quote />
      </article>
      <footer>
        <code>@oxblood/commerce/quote</code>
        <span>Edit the shipping rule to try a new policy.</span>
      </footer>
    </>
  );
}
