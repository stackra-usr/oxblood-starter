# Configuration guide

[oxblood.config.ts](../oxblood.config.ts) combines these modules. Run
`pnpm --silent run inspect` to see the same validated values consumed by the tools.

| Module | Controls | Default |
| --- | --- | --- |
| [app.ts](app.ts) | Browser title and HTML language | Oxblood playground, en |
| [site.ts](site.ts) | Metadata and indexing | Preview, no indexing |
| [web.ts](web.ts) | Vite adapter and local API | Shared development origin |
| [targets.ts](targets.ts) | Local HTTP server | Loopback port 4174 |
| [testing.ts](testing.ts) | Isolated production preview and timeout | 4194 and 120 seconds |
| [deployments.ts](deployments.ts) | Public names for preview and production | Empty, no release destination |

Use the shell to override a local [.env](../.env.example) value. Both override
the TypeScript defaults. Restart the dev server after editing settings and
rebuild before publishing. The inspector prints public settings. Never put
tokens, signing keys or database URLs in these modules.

## When to add another module

Add a file when a runtime needs its settings. Include validation, defaults,
a documented example and a test in the same change. Register it in the root
entry so unsupported keys fail immediately.

| Capability | Suggested home once implemented |
| --- | --- |
| Authentication and sessions | Server auth and session settings with provider secret references |
| Database, cache, queue, mail | Separate server modules for installed drivers |
| Storage and external services | Server modules for buckets, endpoints and secret references |
| Logging and security | Runtime-specific redaction, headers, policy and telemetry settings |
| Time zone | Domain or server settings when scheduling or date formatting is introduced |

A static web build has no trusted server runtime. A new config file alone
cannot enable a driver, deploy infrastructure or produce native binaries.
