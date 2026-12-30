# Oxblood core

The playground imports [authoring verbs and numeric helpers](src/index.ts) through `@oxblood/core` and the [cart query](src/quote/quote.query.ts) through `@oxblood/core/quote`.

The query subtracts the voucher before it calls [the shipping rule](src/quote/shipping.rule.ts). All prices use integer cents. [The lifecycle module](src/quote/quote.lifecycle.ts) shows how to guard a quantity and return a typed event from a job.

Use `checkI32` for external integers. Branch on `result.ok` before reading `value` or `error`.

Run `pnpm test` from the workspace root. Add cases to [the pricing tests](tests/quote.test.ts) or [the job tests](tests/lifecycle.test.ts).
