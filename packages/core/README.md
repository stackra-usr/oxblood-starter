# Local Oxblood core

Import from [src/index.ts](src/index.ts). The five verbs preserve the supplied specification. Your application calls its methods directly.

Use `ok(value)` or `err(error)` to construct a `Result`. Branch on `result.ok` before reading `value` or `error`. Validate external numeric input with `checkI32` before performing integer calculations.
