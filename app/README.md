# Browser application

Run `npm start` at the repository root. The [CLI](../packages/cli) installs
locked tools on first use and starts Vite. [index.html](../index.html) loads
[main.tsx](main.tsx), which mounts [App](app.tsx) exactly once.

| Where | What belongs here |
| --- | --- |
| [assets](assets/) | Icons and images processed by Vite |
| [components](components/) | Shared application-specific UI |
| [layouts](layouts/) | Shells around pages |
| [pages](pages/) | Screen composition, headings and copy |
| [features](features/) | User interactions and feature styles |
| [styles](styles/) | Global CSS and Tailwind entry |

## Add a feature

1. Put business behavior in a domain package. Test its public API without a browser.
2. Add the interaction under features/. Use the public UI and domain entries.
3. Compose it on a page. Use the existing layout when the surrounding chrome is shared.
4. Add a browser test under [tests/e2e](../tests/e2e/). Run `npm run check`
   and `npm run test:e2e`.

Keep Node dependencies and configuration readers outside the browser import
graph. Document inputs, units and effects at module boundaries.
