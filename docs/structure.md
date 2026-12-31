# Where to make a change

| Path | Owner and purpose |
| --- | --- |
| [app/src/main.ts](../app/src/main.ts) | Mount a single React root. Keep rendering separate from rule evaluation. |
| [app/src/app.tsx](../app/src/app.tsx) | Compose layouts and pages. |
| [app/src/features/quote](../app/src/features/quote/) | Quote form, presentation, and web subscription. |
| [app/src/components](../app/src/components/) | Shared controls and first-run guide. |
| [app/src/styles](../app/src/styles/) | Tailwind, font imports, theme and responsive layout. |
| [app/src/assets](../app/src/assets/) | Imported images and icons that Vite fingerprints. |
| [public](../public/) | Assets with stable URLs. Treat everything here as public. |
| [packages/commerce](../packages/commerce/) | Unit prices, validation, calculations, events and portable types. |
| [services/quote](../services/quote/) | Trusted policy inputs and HTTP routes. |
| [config](../config/) | Typed settings and local development adapter. |
| [tests](../tests/) | Configuration and cross-workspace tests. Keep unit tests beside the implementation. |
| [vendor](../vendor/) | Reviewed framework dependencies, installed by pnpm. |

## Root files

- [package.json](../package.json) defines orchestration commands and tool versions. [pnpm-workspace.yaml](../pnpm-workspace.yaml) registers the app, services and packages. Commit the single [lockfile](../pnpm-lock.yaml) with dependency changes.
- [index.html](../index.html) is the Vite entry at the workspace root. It links the app bootstrap, styles and favicon. [oxblood.config.ts](../oxblood.config.ts) validates settings shared by commands.
- [tsconfig.json](../tsconfig.json) applies strict checking. [.nvmrc](../.nvmrc) selects Node. [.editorconfig](../.editorconfig), [.gitattributes](../.gitattributes) and [.gitignore](../.gitignore) cover formatting, line endings and local output.
- [.env.example](../.env.example) lists **public** optional overrides. Leave secrets out. [CI](../.github/workflows/test.yml) installs locked dependencies and verifies the app.
