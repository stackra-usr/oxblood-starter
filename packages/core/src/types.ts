/**
 * @layer core
 * @owner framework
 * @status stable
 *
 * Type brands that lower one-to-one onto Blood primitives.
 * I32 → i32, I64 → i64, U64 → u64, F64 → f64.
 */

import { fail, ok, type CoreError, type Result } from "./result.ts";

/**
 * Signed 32-bit integer. Lowers to Blood `i32`.
 */
export type I32 = number & { readonly __brand: "I32" };

/**
 * Signed 64-bit integer. Lowers to Blood `i64`.
 */
export type I64 = number & { readonly __brand: "I64" };

/**
 * Unsigned 64-bit integer. Lowers to Blood `u64`.
 */
export type U64 = number & { readonly __brand: "U64" };

/**
 * 64-bit float. Lowers to Blood `f64`.
 */
export type F64 = number & { readonly __brand: "F64" };

/**
 * Boolean value. Reference TypeScript uses `boolean`; Blood lowering is planned.
 */
export type Bool = boolean;

/**
 * UTF-8 string. Reference TypeScript uses `string`; Blood lowering is planned.
 */
export type Str = string;

/**
 * Ordered list. Reference TypeScript uses arrays; Blood lowering is planned as `Vec<T>`.
 */
export type Vec<T> = readonly T[];

/**
 * Optional value. Reference TypeScript uses a tagged union; Blood lowering is planned as `Option<T>`.
 */
export type Option<T> =
  | { readonly kind: "some"; readonly value: T }
  | { readonly kind: "none" };

/**
 * Brands a finite integer as I32 for reference runtime code.
 *
 * @param value - Candidate integer.
 * @returns The branded I32. Use checkI32 to validate inputs.
 */
export function i32(value: number): I32 {
  return value as I32;
}

/**
 * Checks and brands a finite integer as I32.
 *
 * @param value - Candidate integer.
 * @returns The branded I32, or InvalidI32.
 */
export function checkI32(value: number): Result<I32, CoreError> {
  if (!Number.isInteger(value) || value < -2147483648 || value > 2147483647) {
    return fail("InvalidI32", `Value ${value} is not a valid I32.`);
  }
  return ok(value as I32);
}

/**
 * Brands a finite number as F64 for reference runtime code.
 *
 * @param value - Candidate float.
 * @returns The branded F64. Validate the number before calling.
 */
export function f64(value: number): F64 {
  return value as F64;
}

/**
 * Builds a present Option.
 *
 * @param value - Contained value.
 * @returns An Option in the some state.
 */
export function some<T>(value: T): Option<T> {
  return { kind: "some", value };
}

/**
 * Builds an empty Option.
 *
 * @returns An Option in the none state.
 */
export function none<T = never>(): Option<T> {
  return { kind: "none" };
}
