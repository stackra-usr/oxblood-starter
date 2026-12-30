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
