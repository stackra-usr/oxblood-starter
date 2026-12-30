# Cart examples

Start with [the shipping rule](shipping.rule.ts), then follow its call from [the quote query](quote.query.ts). All prices use integer cents. The voucher reduces the merchandise subtotal before the shipping rule runs.

[The lifecycle example](quote.lifecycle.ts) combines a guard, an event and a job. Its tests call the job directly without a server.
