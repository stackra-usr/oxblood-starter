<p align="center">
  <img src="assets/banner.svg" alt="Oxblood" width="100%">
</p>

<a id="oxblood-starter"></a>
<h1 align="center">Oxblood Starter</h1>

<p align="center">
  Edit a TypeScript rule, see the cart total change in your browser, and test the same code from the terminal.
</p>

<p align="center">
  <a href="https://github.com/stackra-usr/oxblood-starter/actions/workflows/test.yml"><img alt="Checks" src="https://github.com/stackra-usr/oxblood-starter/actions/workflows/test.yml/badge.svg?branch=main"></a>
  <a href="https://nodejs.org/"><img alt="Node 24 or newer" src="https://img.shields.io/badge/Node.js-24%2B-417E38?logo=nodedotjs&amp;logoColor=white"></a>
  <a href="tsconfig.json"><img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&amp;logoColor=white"></a>
  <a href="package.json"><img alt="No runtime dependencies" src="https://img.shields.io/badge/runtime_deps-0-8B1E3F"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#commands">Commands</a> · <a href="#your-first-change">First change</a> · <a href="#workspace">Workspace</a> · <a href="#static-build">Static build</a>
</p>

## Quick start

Use **Node.js 24 or newer** and either pnpm or npm. The workspace includes a local copy of the Oxblood authoring API. You can run it without credentials, a database, or a native compiler.

```sh
git clone https://github.com/stackra-usr/oxblood-starter.git
cd oxblood-starter
pnpm install --frozen-lockfile
pnpm dev
```

<details>
<summary>Use npm instead</summary>

```sh
git clone https://github.com/stackra-usr/oxblood-starter.git
cd oxblood-starter
npm ci
npm run dev
```

</details>

Open **[localhost on port 4174](http://127.0.0.1:4174)**. Change the quantity from **2** to **3**. The discounted subtotal rises above the free shipping threshold and the total becomes **$53.00**. Select **Reset** to restore the original cart.

![Default cart. Two items cost $36.00. A $1.00 voucher and $6.00 shipping bring the total to $41.00.](assets/flow.svg)

The output panel shows dollars and the raw `Result` in cents. For the default cart, the query returns `{ "ok": true, "value": 4100 }`.

## Commands

Run these from the workspace root. Stick to one package manager per checkout.

| Task | pnpm | npm |
| --- | --- | --- |
| Install locked tools | `pnpm install --frozen-lockfile` | `npm ci` |
| Start the playground | `pnpm dev` | `npm run dev` |
| Check types | `pnpm typecheck` | `npm run typecheck` |
| Run the Node test suite | `pnpm test` | `npm test` |
| Generate a static site | `pnpm build` | `npm run build` |
| Serve the last build | `pnpm preview` | `npm run preview` |
| Run type checks, tests and build | `pnpm check` | `npm run check` |

## Your first change

1. Open [the shipping rule](examples/shipping.rule.ts). Its `run` method returns zero shipping once the subtotal meets the threshold.
2. Try changing `>=` to `>` and refresh the playground. Set **quantity** to **3** and **voucher** to **400**. At exactly $50.00 the cart now adds $6.00 shipping.
3. Run `pnpm test`. The test named **free shipping exactly at the threshold** catches the change.
4. Restore `>=` and run `pnpm check`. When changing the business policy intentionally, update the expected result and the rule description together.

### Five authoring verbs

| Verb | Example | Responsibility |
| --- | --- | --- |
| `define.rule` | [ShippingRule](examples/shipping.rule.ts) | Choose a shipping fee. |
| `handle.query` | [QuoteQuery](examples/quote.query.ts) | Apply a voucher and call the rule. |
| `guard.check` | [Quantity](examples/quote.lifecycle.ts) | Reject invalid quantities. |
| `emit.event` | [Quoted](examples/quote.lifecycle.ts) | Construct a typed event value. |
| `schedule.job` | [RefreshQuote](examples/quote.lifecycle.ts) | Run the guarded query and return the event. |

The [lifecycle tests](tests/lifecycle.test.ts) invoke the job directly. Scheduling and event delivery belong to the host application. Use `checkI32` to validate untrusted numbers. The `i32` helper only brands a number that you have already checked.

## Workspace

| Path | What belongs here |
| --- | --- |
| [apps/playground](apps/playground) | Browser UI, local HTTP server and static build |
| [examples](examples) | Editable rules, queries and lifecycle examples |
| [packages/core](packages/core) | Local authoring verbs, result types and numeric helpers |
| [tests](tests) | Business rules and lifecycle tests |
| [targets](targets) | Generated site under `playground/`, ignored by Git |
| [.github/workflows](.github/workflows/test.yml) | Type checks, tests, build and a compiled query check on every push and pull request |

## Static build

Run `pnpm build`, stop the development server with **Ctrl+C**, then run `pnpm preview`. To deploy the playground on a static host, upload the contents of `targets/playground/`. Only ship files that are safe to expose to every visitor.

This starter runs the TypeScript implementation. The static build emits browser JavaScript. Native Blood, WebAssembly, mobile and Worker builds are outside this workspace.

## Troubleshooting

- **Port in use** — Run `PORT=4200 pnpm dev` on macOS or Linux. In PowerShell set `$env:PORT=4200` before starting the server.
- **A change is missing** — Refresh the browser in dev mode. For preview, rebuild first. Register any new browser module in the [playground file list](apps/playground/playground.mjs).
- **TypeScript fails to load** — Check `node --version` and use Node 24+. Run the install command again after switching Node versions.

<p align="center"><a href="#oxblood-starter"><img src="assets/logo.svg" width="36" alt="Back to top"></a></p>
