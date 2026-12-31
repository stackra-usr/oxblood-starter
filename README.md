<p align="center">
  <img src=".github/assets/banner.svg" alt="Oxblood" width="100%">
</p>

<a id="oxblood-starter"></a>
<h1 align="center">Oxblood Starter</h1>

<p align="center">
  Edit a TypeScript rule, see the cart total change in your browser, and test the same code from the terminal.
</p>

<p align="center">
  <a href="https://github.com/stackra-usr/oxblood-starter/actions/workflows/test.yml"><img alt="Checks" src="https://github.com/stackra-usr/oxblood-starter/actions/workflows/test.yml/badge.svg?branch=architecture%2Fstarter"></a>
  <a href="https://nodejs.org/"><img alt="Node 24 or newer" src="https://img.shields.io/badge/Node.js-24%2B-417E38?logo=nodedotjs&amp;logoColor=white"></a>
  <a href="tsconfig.json"><img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&amp;logoColor=white"></a>
  <a href="package.json"><img alt="React and HeroUI" src="https://img.shields.io/badge/React_19-HeroUI_3-8B1E3F"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#commands">Commands</a> · <a href="#your-first-change">First change</a> · <a href="#workspace">Workspace</a> · <a href="#static-build">Static build</a>
</p>

## Quick start

Use **Node.js 24 or newer**. Install [pnpm 10.34.10](https://pnpm.io/installation) as pinned in package.json. No account, private registry, environment file or native compiler is needed.

```sh
git clone --branch architecture/starter https://github.com/stackra-usr/oxblood-starter.git
cd oxblood-starter
pnpm start
```

Already in the project? Run **`pnpm start`**. The first launch installs locked dependencies from public npm. Later launches reuse the installed tools.

Open the URL printed by Vite, usually [http://127.0.0.1:4174](http://127.0.0.1:4174). Change the quantity from **2** to **3**. The discounted subtotal rises above the free shipping threshold and the total becomes **$53.00**. Select **Reset** to restore the original cart.

![Default cart. Two items cost $36.00. A $1.00 voucher and $6.00 shipping bring the total to $41.00.](.github/assets/flow.svg)

The output panel shows dollars and the raw `Result` in cents. For the default cart, the query returns `{ "ok": true, "value": 4100 }`.

## Commands

Run these from the workspace root. Commit pnpm-lock.yaml whenever dependencies change.

| Task | pnpm |
| --- | --- |
| Install on first use and start | `pnpm start` |
| Install locked tools | `pnpm install --frozen-lockfile` |
| Start the playground and local API | `pnpm dev` |
| Check types | `pnpm typecheck` |
| Run the standalone quote API | `pnpm service` |
| Check the built application in Chromium | `pnpm test:e2e` |
| Test pricing only | `pnpm test:quote` |
| Run the Node test suite | `pnpm test` |
| Generate a static site | `pnpm build` |
| Serve the last build | `pnpm preview` |
| Run type checks, tests and build | `pnpm check` |
| Check local tools | `pnpm run doctor` |
| List CLI commands | `pnpm oxblood --help` |

| Metadata and indexing | [config/site.ts](config/site.ts) | `PAGE_TITLE`, `SITE_URL`, `SITE_INDEXABLE` |
Before the first browser test, run `pnpm exec playwright install chromium --only-shell`.

## Workspace

```text
app/src/             React screens, controls, styles and bootstrap
config/              App, web, testing and deployment settings
docs/                Ownership map and architecture decisions
packages/commerce/   Portable pricing rules and public policy schema
public/              Files served unchanged
services/quote/      Node API, policy source and live updates
tests/               Configuration checks and Playwright flows
vendor/              Pinned framework packages pending publication
```

See the [file guide](docs/structure.md) and [architecture decisions](docs/decisions.md).
The CLI, core, clients and UI ship as [versioned packages](vendor/README.md).
Only the commerce package contains product rules.

## Your first change

1. Open [the shipping rule](packages/commerce/src/quote/shipping.rule.ts). The threshold is inclusive. Change the comparison and run `pnpm test:quote` to see the boundary test fail. Restore the comparison before continuing.
2. Open two tabs in development. Set quantity to 3 in one tab. Change `threshold` in [policy.json](services/quote/src/policy.json) from 5000 to 7500. The total in that tab moves from $53 to $59. Both tabs keep their cart inputs.
3. Restore the threshold. Inspect [the browser subscription](app/src/features/quote/policy.web.ts) and [the service](services/quote/src/http.ts). The event tells the client to fetch fresh policy. The API independently checks submitted quantities and rejects supplied totals.

## Static build

Run `pnpm check`, then `pnpm preview`. Publish only `dist/`. This artifact is a standalone calculator. Live policy updates run in development. A static deployment does not run Node or create an API.

[Settings](config/README.md) have local defaults. No secrets are required. Configure a destination in [deployments.ts](config/deployments.ts) before using `pnpm plan preview` or `pnpm plan production`. These commands only print a plan. They never upload files or change DNS.

The starter currently ships web and a local Node example. Native hosts, an Artery runtime, Studio and payment processing are outside this release.
