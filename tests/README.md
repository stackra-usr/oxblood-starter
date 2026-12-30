# Browser verification

Install Chromium once with `npx playwright install chromium --only-shell`.
Run `npm run test:e2e` from the root. Set CHROMIUM_PATH for an existing
compatible browser. The server uses [testing defaults](../config/testing.ts).

Keep domain and configuration tests in their owning packages. Use this
directory for workflows that exercise the built application across packages.
