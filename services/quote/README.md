# Quote API

`pnpm dev` shares the Vite origin with this API. For a separate loopback server run `pnpm service` on port 8788, configurable with `QUOTE_PORT`.

```sh
curl 'http://127.0.0.1:8788/api/quote?quantity=2&voucherCents=100'
curl 'http://127.0.0.1:8788/api/policy'
curl -N 'http://127.0.0.1:8788/api/events'
```

Edit [policy.json](src/policy.json) to trigger a public refresh. Amounts are integer cents. Invalid updates leave the previous policy active. This demonstration accepts a hypothetical voucher amount. A real checkout must resolve discounts from trusted records, check account permissions and reprice before charging.
