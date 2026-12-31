# Application

[main.ts](src/main.ts) mounts [App](src/app.tsx). Layouts frame pages. Features own form state, controls and specific styles. Shared assets and components stay in [src](src/). Keep commerce logic in [the shared package](../packages/commerce/).

The [web subscription](src/features/quote/policy.web.ts) connects only during development. The static calculator needs no backend. Run `pnpm dev` or `pnpm test:e2e` from the root.
