import { Quote } from "../features/quote/quote.tsx";
import { Ribbon } from "../components/ribbon.tsx";

/** Make the first edit discoverable without requiring a visit to external docs. */
export function QuotePage() {
  return <>
    <section className="hero" aria-labelledby="welcome">
      <div>
        <span className="eyebrow"><i /> Starter playground</span>
        <h1 id="welcome">Hello, <em>Oxblood.</em></h1>
        <p>Your first rule is running. Change a cart value to see the result, or open the quick start to edit the code.</p>
      </div>
      <Ribbon />
    </section>
    <article data-quote aria-label="Cart calculator"><Quote /></article>
  </>;
}
