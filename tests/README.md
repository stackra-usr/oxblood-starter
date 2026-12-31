# Browser verification

Install Chromium once with `pnpm exec playwright install chromium --only-shell`.
Run `pnpm test:e2e` from the root. Set CHROMIUM_PATH for an existing
compatible browser. The server uses [testing defaults](../config/testing.ts).

Keep domain tests with their packages and config tests in tests/config. Use this
directory for workflows that exercise the built application across packages.
