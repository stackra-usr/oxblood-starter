# Starter decisions

These decisions describe the review branch. The acceptance check for each one runs from the root.

## 01 · One application

Start with one product. Pages own composition and features own interactions. Keep platform integration at the edge, such as the explicit import of `policy.web.ts`. Additional native hosts and automatic file selection require new build support. Run `pnpm test:e2e` for the web experience.

## 02 · Share calculations, keep authority in the service

Both clients and the API import the commerce package. Each user can explore a hypothetical threshold. Only the API chooses the policy for a server quote. The example never takes a payment. Run `pnpm test` for invalid, duplicate and unexpected fields and threshold comparisons.

## 03 · Use live events as refresh signals

The service validates policy before announcing a change. A public event carries a wire name and occurrence ID. The browser reads the latest policy on connect and on invalidation. Quantity and voucher remain local. A disconnected calculator can still estimate using the last displayed inputs. Private resources would require authentication, authorization and identity-scoped caching on both reads and subscriptions. Follow the two-tab check in the [root guide](../README.md).

## 04 · Keep framework implementation outside the starter

Use public TypeScript exports from packaged dependencies. The starter has no runtime compiler requirement. Add provider contracts in the framework when a real consumer needs them. A native provider can later implement a compatible operation after it passes the same tests. Verify a clean installation with `pnpm install --frozen-lockfile` and `pnpm check`.
