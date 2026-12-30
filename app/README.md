# Browser app

Run `npm start` from the repository root. On first use [the launcher](start.ts) installs locked development tools. [Vite](vite.config.ts) listens on loopback, starting at port 4174.

- [index.html](index.html) and [the stylesheet](src/style.css) define the form and responsive layout.
- [src/main.ts](src/main.ts) reads browser inputs and displays the result returned by `@oxblood/commerce/quote`.
- [The Playwright suite](e2e/quote.spec.ts) checks the built site, shipping boundary, invalid input and reset at mobile width.

`npm run build` typechecks and emits a static site in `app/dist/`. Use `npm run preview` to inspect it locally.
