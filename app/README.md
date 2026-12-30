# Browser app

Run `npm start` from the workspace root. The [launcher](start.ts) installs locked
tools on first use. Vite serves the page on loopback. Set the local port in
[targets.ts](../config/targets.ts) or override it with `PORT`.

## Where code belongs

| Path | Responsibility |
| --- | --- |
| [index.html](index.html) | Semantic page structure, metadata and feature mount points |
| [src/main.ts](src/main.ts) | Browser startup and mounting features once |
| [src/features/quote/](src/features/quote/) | Form events, display formatting and scoped styles for one feature |
| [src/styles/global.css](src/styles/global.css) | Shared colors, typography, layout, focus and style imports |
| [src/assets/](src/assets/) | Images, fonts and icons that Vite can process and fingerprint |
| [tooling/](tooling/) | Node-only config validation, environment loading and inspection |
| [e2e/](e2e/) | Playwright tests against a production build |

## Styling

The official Tailwind Vite plugin compiles utilities from the app. Edit
[theme tokens](../packages/ui/src/theme.css) for shared colors. Use complete
class names in templates so Tailwind can discover them at build time.

## Rules for adding a feature

1. Give the feature a named mount point in HTML. Mount its React root from
   [main.ts](src/main.ts). Scope selectors and CSS to that feature. Import the
   stylesheet from the global entry. Keep one-off UI next to its consumer.
2. Import controls from `@oxblood/ui/react` and keep vendor-specific imports in [UI](../packages/ui/). Import a public domain contract such as `@oxblood/commerce/quote`. Leave
   pricing and input validation in [commerce](../packages/commerce/). Domain
   packages never import browser code. Keep Node tooling out of client imports.
3. Add `src/components/` when two features share a UI element. Add `src/pages/`
   and routing when there is a second navigable screen. Add `public/` only for
   stable URLs that must bypass Vite processing, such as robots.txt. Every
   file there is public. Never store credentials in assets or browser code.
4. Document units, side effects and ownership at public boundaries. Verify the
   user flow with `npm run test:e2e` and the domain logic with `npm run check`.

## Hosting

Publish only `app/dist/` over HTTPS. Revalidate index.html and cache fingerprinted
assets as immutable. Use `npm run preview` only for local verification.
