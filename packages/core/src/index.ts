/**
 * @layer core
 * @owner framework
 * @status stable
 *
 * Agent-facing authoring API: five verbs, Result, and type brands.
 */
export { define, handle, emit, schedule, guard } from "./generated/authoring.generated.ts";
export type { Result, Ok, Err, CoreError } from "./result.ts";
export { ok, err, fail } from "./result.ts";
export type { I32, I64, U64, F64, Bool, Str } from "./types/primitives.ts";
export { i32, checkI32, f64 } from "./types/primitives.ts";
export type { Vec, Option } from "./types/containers.ts";
export { some, none } from "./types/containers.ts";
