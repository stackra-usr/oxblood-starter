# Browser playground

From the repository root run `pnpm dev`. The server listens on loopback at port 4174 by default. Refresh after editing a source file.

- [index.html](index.html) defines the form and its validation limits.
- [src/main.ts](src/main.ts) reads the inputs, calls the query and displays the result.
- [playground.mjs](playground.mjs) serves only listed modules and emits the same files for static hosting. Add new browser imports to its module list.

Use `pnpm build` then `pnpm preview` to try the built files.
