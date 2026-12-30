import { useState } from "react";
import { Button, IntegerField } from "@oxblood/ui/react";
import { moneyLimit, quantityLimit, quoteCart } from "@oxblood/commerce/quote";

const defaults = {
  quantity: "2",
  voucher: "100",
  threshold: "5000",
  fee: "600",
};
const labels = {
  quantity: "Quantity",
  voucher: "Voucher (¢)",
  threshold: "Free shipping threshold (¢)",
  fee: "Shipping fee (¢)",
};

/** Leave invalid values for commerce to reject. Convert cents only at display time. */
export function Quote() {
  const [cart, setCart] = useState(defaults);
  const read = (value: string) => (value === "" ? NaN : Number(value));
  const result = quoteCart(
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
          setCart(defaults);
        }}
      >
        <section>
          <b>Inputs</b>
          <Button type="reset" variant="ghost" size="sm">
            Reset
          </Button>
        </section>
        {(Object.keys(labels) as (keyof typeof labels)[]).map((name) => (
          <IntegerField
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
      </form>
      <aside>
        <small>Total · USD</small>
        <div>
          $
          <output aria-label="Total in dollars">
            {result.ok ? (result.value / 100).toFixed(2) : "—"}
          </output>
        </div>
        <pre aria-live="polite">
          {result.ok ? JSON.stringify(result, null, 2) : result.error.message}
        </pre>
      </aside>
    </>
  );
}
