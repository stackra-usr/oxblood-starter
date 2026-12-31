import { usePolicy } from "./policy.web.ts";
import { useEffect, useState } from "react";
import { Button, IntegerField } from "@oxblood/ui/react";
import { moneyLimit, quantityLimit, quoteReceipt, unitPriceCents } from "@oxblood/commerce/quote";

const usd = (cents: number) => "$" + (cents / 100).toFixed(2);

const defaults = {
  quantity: "2",
  voucher: "100",
  threshold: "5000",
  fee: "600",
};
const labels = {
  quantity: "Quantity",
  voucher: "Voucher (¢)",
  threshold: "Threshold (¢)",
  fee: "Shipping fee (¢)",
};

/** Leave invalid values for commerce to reject. Convert cents only at display time. */
export function Quote() {
  const [cart, setCart] = useState(defaults);
  const policy = usePolicy();
  useEffect(() => {
    if (policy?.status !== "ready") return;
    const { threshold, fee } = policy.data;
    setCart(previous => ({ ...previous, threshold: String(threshold), fee: String(fee) }));
  }, [policy]);
  const read = (value: string) => (value === "" ? NaN : Number(value));
  const result = quoteReceipt(
    read(cart.quantity),
    read(cart.voucher),
    read(cart.threshold),
    read(cart.fee),
  );
  return (
    <>
      <form
        onSubmit={(event) => event.preventDefault()}
        onReset={(event) => {
          event.preventDefault();
          setCart(policy?.status === "ready" ? {
            ...defaults, threshold: String(policy.data.threshold), fee: String(policy.data.fee),
          } : defaults);
        }}
      >
        <div className="card-heading">
          <h2>Cart quote</h2>
          <Button type="reset" variant="ghost" size="sm"><span aria-hidden="true">↺</span> Reset</Button>
        </div>
        <p>Each item costs {usd(unitPriceCents)}. Enter amounts in cents.</p>
        <div className="fields">
        {(Object.keys(labels) as (keyof typeof labels)[]).map((name) => (
          <IntegerField
            errorId="quote-error"
            key={name}
            name={name}
            label={labels[name]}
            value={cart[name]}
            min={name === "quantity" ? 1 : 0}
            max={name === "quantity" ? quantityLimit : moneyLimit}
            onChange={(value) =>
              setCart((previous) => ({ ...previous, [name]: value }))
            }
          />
        ))}
        </div>
        <div className="scenarios">
          <span>Try</span>
          <button type="button" onClick={() => setCart({...defaults,quantity:"3"})}>Free shipping</button>
          <button type="button" onClick={() => setCart({...defaults,quantity:"3",voucher:"400"})}>At threshold</button>
        </div>
      </form>
      <aside aria-label="Quote result">
        <div className="receipt-head">
          <span>Total · USD</span>
          <span className="status"><i />{!result.ok ? "Check inputs" : policy?.status === "offline" ? "Offline estimate" : "Estimate"}</span>
        </div>
        <div className="amount"><span aria-hidden="true">$</span><output aria-label="Total in dollars">{result.ok ? (result.value/100).toFixed(2) : "—"}</output></div>
        {result.ok ? <dl>
          <div><dt>Subtotal</dt><dd>{usd(result.subtotal)}</dd></div>
          <div><dt>Voucher</dt><dd>−{usd(result.discount)}</dd></div>
          <div><dt>Shipping</dt><dd>{result.shipping === 0 ? "Free" : usd(result.shipping)}</dd></div>
        </dl> : <pre role="alert" id="quote-error">{result.error.message}</pre>}
        {result.ok && <details><summary>View JSON</summary><pre>{JSON.stringify(result,null,2)}</pre></details>}
      </aside>
    </>
  );
}
