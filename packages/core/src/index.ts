/**
 * @layer core
 * @owner framework
 * @status stable
 *
 * Agent-facing authoring API: five verbs, Result, and type brands.
 */
export { define, handle, emit, schedule, guard } from "./authoring.generated.ts";
export type { Result, Ok, Err, CoreError } from "./result.ts";
export { ok, err, fail } from "./result.ts";
export type { I32, I64, U64, F64, Bool, Str, Vec, Option } from "./types.ts";
export { i32, checkI32, f64, some, none } from "./types.ts";
