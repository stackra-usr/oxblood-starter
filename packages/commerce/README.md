# Commerce

The app calls [quoteCart](src/quote/index.ts) through `@oxblood/commerce/quote`. Validate inputs here so every host gets the same errors. Keep browser APIs, networking and formatting out of this package.

[The query](src/quote/quote.query.ts) subtracts the voucher before it calls [the shipping rule](src/quote/shipping.rule.ts). All prices use integer cents. [The lifecycle module](src/quote/quote.lifecycle.ts) shows a local job that returns a typed event.

- Change pricing and run `npm run test:quote` against [the pricing tests](src/quote/__tests__/quote.test.ts).
- Change job behavior and run `npm test` to include [the job tests](src/quote/__tests__/lifecycle.test.ts).
- Import the five verbs, branded values and results from [the public entry](../core/src/index.ts). Treat `../core/src/generated/` as read-only.

A successful result carries `value`. A failure carries `error.kind` and `error.message`. Branch on `ok` before reading either.
