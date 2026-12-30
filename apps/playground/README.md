# Playground

Run `pnpm dev` from the repository root. [Vite](vite.config.ts) serves the app on port 4174 and reloads the page when you edit the workspace.

- [index.html](index.html) defines the form and input constraints.
- [src/main.ts](src/main.ts) passes validated inputs to `@oxblood/core/quote` and displays the result.
- [e2e/quote.spec.ts](e2e/quote.spec.ts) checks the shipping threshold, invalid input and reset on a narrow screen.

`pnpm build` produces a static site in `dist/`. Use `pnpm preview` to inspect it.
