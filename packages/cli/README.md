# Workspace CLI

Use `npm run oxblood -- --help` to list commands. Package scripts call the same
[entry point](src/index.ts). The CLI lives in the workspace until it can be
installed separately. Use Node 24 or newer.

- [Startup](src/start.ts) runs before Vite. It uses the invoking package manager
  to install a clean workspace. Use a locked reinstall after dependency changes.
- [Environment](src/environment.ts) and [schema](src/schema.ts) resolve and
  validate public settings. Inspect and plan work offline before installation.
- [Web defaults](src/web.ts) configure Vite, Tailwind and the HTML transform.
- [Browser defaults](src/playwright.config.ts) build and preview the site
  on an isolated port. The CLI supplies the config path explicitly.

Use `npm run --silent doctor` to check the Node version and local tool resolution.
It does not install browsers or check cloud credentials. A failed command returns
a nonzero exit status. Inspection and planning emit JSON for automation.
