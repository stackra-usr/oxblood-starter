<p align="center">
  <img src=".github/assets/banner.svg" alt="Oxblood" width="100%">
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
  <a href="package.json"><img alt="React and HeroUI" src="https://img.shields.io/badge/React_19-HeroUI_3-8B1E3F"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#commands">Commands</a> · <a href="#your-first-change">First change</a> · <a href="#workspace">Workspace</a> · <a href="#static-build">Static build</a>
</p>

## Quick start

Use **Node.js 24 or newer**. Node includes npm. No account, private registry, environment file or native compiler is needed.

```sh
git clone https://github.com/stackra-usr/oxblood-starter.git
cd oxblood-starter
npm start
```

Already in the project? Run **`npm start`** or **`pnpm start`**. The first launch installs locked dependencies from public npm. Later launches reuse the installed tools. The workspace pins pnpm 10.34.10 for pnpm users.

Open the URL printed by Vite, usually [http://127.0.0.1:4174](http://127.0.0.1:4174). Change the quantity from **2** to **3**. The discounted subtotal rises above the free shipping threshold and the total becomes **$53.00**. Select **Reset** to restore the original cart.

![Default cart. Two items cost $36.00. A $1.00 voucher and $6.00 shipping bring the total to $41.00.](.github/assets/flow.svg)

The output panel shows dollars and the raw `Result` in cents. For the default cart, the query returns `{ "ok": true, "value": 4100 }`.

## Commands

Run these from the workspace root. Stick to one package manager per checkout.

| Task | pnpm | npm |
| --- | --- | --- |
| Install on first use and start | `pnpm start` | `npm start` |
| Install locked tools | `pnpm install --frozen-lockfile` | `npm ci` |
| Start the playground | `pnpm dev` | `npm run dev` |
| Check types | `pnpm typecheck` | `npm run typecheck` |
| Test pricing only | `pnpm test:quote` | `npm run test:quote` |
| Run the Node test suite | `pnpm test` | `npm test` |
| Generate a static site | `pnpm build` | `npm run build` |
| Serve the last build | `pnpm preview` | `npm run preview` |
| Run type checks, tests and build | `pnpm check` | `npm run check` |
| Check local tools | `pnpm run doctor` | `npm run doctor` |
| List CLI commands | `pnpm oxblood --help` | `npm run oxblood -- --help` |

## Configure and plan a release

[oxblood.config.ts](oxblood.config.ts) assembles the settings below. Start without
an account or a local environment file. Each setting has a docblock explaining
its purpose, defaults and effect on the running app.

| Change | Edit | Override |
| --- | --- | --- |
| Browser title and language | [config/app.ts](config/app.ts) | `APP_NAME`, `APP_LOCALE` |
| Browser test port and timeout | [config/testing.ts](config/testing.ts) | `E2E_PORT` for the port |
| Local server port | [config/targets.ts](config/targets.ts) | `PORT` |
| Preview and production placement | [config/deployments.ts](config/deployments.ts) | Explicit environment in the plan command |

For local overrides, copy [.env.example](.env.example) to `.env` at the workspace
root. Shell values take priority over the file, followed by the TypeScript defaults.
Restart Vite after changing the file. Rebuild to publish a changed title.
Keep secrets in your CI or provider. Only use public values for these settings.

To plan a release, uncomment the relevant entry in [config/deployments.ts](config/deployments.ts)
and replace the example hostname with your own. For example,

```ts
export default {
  preview: { target: "web", kind: "host", hostname: "preview.example.org" },
  production: { target: "web", kind: "edge", hostname: "shop.example.org" },
} satisfies Deployments;
```

```sh
npm run --silent inspect
npm run --silent plan -- preview
npm run --silent plan -- production
```

These commands return JSON. Plans are read-only. Missing destinations, duplicate
hosts and unsupported targets fail with a nonzero exit. A host serves static files
at an origin. An edge serves the same files through a CDN. Neither runs a Worker.
After `npm run check`, point your hosting provider at `dist/` only. Configure DNS,
TLS and rollback in the provider. Planning never uploads files or changes infrastructure.
Desktop, mobile and Worker builds require separate adapters and are rejected here.

### Browser tests

Playwright builds the site and starts a preview on port 4194 by default. Install its Chromium browser once if you want to run these tests locally. The dev server and unit tests work without the browser download.

```sh
pnpm exec playwright install chromium --only-shell
pnpm test:e2e
```

With npm, use `npx playwright install chromium --only-shell` and `npm run test:e2e`.

## Your first change

1. Open [the shipping rule](packages/commerce/src/quote/shipping.rule.ts). Its `run` method returns zero shipping once the subtotal meets the threshold.
2. Try changing `>=` to `>` and save the file. Vite reloads the playground. Set **quantity** to **3** and **voucher** to **400**. At exactly $50.00 the cart now adds $6.00 shipping.
3. Run `pnpm test`. The test named **free shipping exactly at the threshold** catches the change.
4. Restore `>=` and run `pnpm check`. When changing the business policy intentionally, update the expected result and the rule description together.

### Five authoring verbs

| Verb | Example | Responsibility |
| --- | --- | --- |
| `define.rule` | [ShippingRule](packages/commerce/src/quote/shipping.rule.ts) | Choose a shipping fee. |
| `handle.query` | [QuoteQuery](packages/commerce/src/quote/quote.query.ts) | Apply a voucher and call the rule. |
| `guard.check` | [Quantity](packages/commerce/src/quote/quote.lifecycle.ts) | Reject invalid quantities. |
| `emit.event` | [Quoted](packages/commerce/src/quote/quote.lifecycle.ts) | Construct a typed event value. |
| `schedule.job` | [RefreshQuote](packages/commerce/src/quote/quote.lifecycle.ts) | Run the guarded query and return the event. |

The [lifecycle tests](packages/commerce/src/quote/__tests__/lifecycle.test.ts) invoke the job directly. Scheduling and event delivery belong to the host application. Use `checkI32` to validate untrusted numbers. The `i32` helper only brands a number that you have already checked.

## Workspace

This is **one app with shared business logic**. The browser calls [quoteCart](packages/commerce/src/quote/index.ts) in process. It validates inputs, calls the query and returns a typed result. No server runs the shipping rule.


| Path | Responsibility |
| --- | --- |
| [app](app) | Browser startup, pages, layouts, features and styles |
| [config](config) | Documented application, target, test and deployment settings |
| [packages/cli](packages/cli) | Commands, tool defaults and config validation |
| [tests](tests) | Production browser tests |
| [public](public) | Stable URLs copied directly to dist, including robots.txt |
| [packages/core](packages/core) | Authoring verbs, types and results |
| [packages/ui](packages/ui) | Web controls, shared prop types and Tailwind theme tokens |
| [packages/commerce](packages/commerce) | Shipping rule, quote query and unit tests |

Start with [the shipping rule](packages/commerce/src/quote/shipping.rule.ts). The playground imports the query through `@oxblood/commerce/quote`. To change the UI, edit [the React form](app/features/quote/quote.tsx) or [the page shell](index.html).

### Where to make a change

| Change | Edit | Verify |
| --- | --- | --- |
| Pricing | [Rule](packages/commerce/src/quote/shipping.rule.ts) and [cases](packages/commerce/src/quote/__tests__/quote.test.ts) | `npm run test:quote` |
| Validation | [Commerce input checks](packages/commerce/src/quote/index.ts) | `npm test` |
| UI | [Form](app/features/quote/quote.tsx) and [styles](app/features/quote/quote.css) | `npm run test:e2e` |

Keep generated declarations in `packages/core/src/generated/` untouched. Import public package exports. Explain units, invariants and side effects in JSDoc. Keep JSON manifests valid and document commands here.

### What ships

This starter builds **web**. A mobile or desktop release still needs a native host, platform tooling and signing. Add a backend when the app requires trusted operations such as confirming prices or storing orders. Keep related operations together until ownership, security, scaling or availability requirements justify splitting them.

A single [TypeScript configuration](tsconfig.json) checks all workspaces. The [CI workflow](.github/workflows/test.yml) runs unit tests, checks types and exercises the production build in Chromium.

## Static build

Run `pnpm build`, stop the development server with **Ctrl+C**, then run `pnpm preview`. If upgrading, change your hosting output directory from the former app subdirectory to root `dist/`. For static hosting, publish the contents of `dist/`. Git ignores this directory. Vite regenerates it from the source on each build.

Serve over HTTPS. Revalidate `index.html` on each visit and cache fingerprinted files in `assets/` as immutable. The build uses relative paths for subdirectory hosting and omits public source maps. Keep secrets on a trusted server. Vite preview is for local verification.

## Troubleshooting

- **Port in use** — Run `PORT=4200 pnpm dev` on macOS or Linux. In PowerShell set `$env:PORT=4200` before starting the server.
- **Preview shows an earlier change** — Rebuild with `pnpm build`. Use `pnpm dev` while editing.
- **Install fails** — Check `node --version` and run the install command from the workspace root. Use the pnpm version pinned in [package.json](package.json) or use `npm ci`.

<p align="center"><a href="#oxblood-starter"><img src=".github/assets/logo.svg" width="36" alt="Back to top"></a></p>
