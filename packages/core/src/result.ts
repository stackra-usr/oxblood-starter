/**
 * @layer core
 * @owner framework
 * @status stable
 *
 * Discriminated success-or-failure value that lowers to Blood Result and fails clauses.
 */

/**
 * Successful Result.
 */
export type Ok<T> = { readonly ok: true; readonly value: T };

/**
 * Failed Result.
 */
export type Err<E> = { readonly ok: false; readonly error: E };

/**
 * Closed success-or-failure union. Callers must branch on `ok`.
 */
export type Result<T, E> = Ok<T> | Err<E>;

/**
 * Shared structured failure used by the reference runtime.
 */
export type CoreError = {
  readonly kind: string;
  readonly message: string;
};

/**
 * Builds a successful Result.
 *
 * @param value - Success payload.
 * @returns An ok Result.
 */
export function ok<T>(value: T): Ok<T> {
  return { ok: true, value };
}

/**
 * Builds a failed Result.
 *
 * @param error - Failure payload.
 * @returns An err Result.
 */
export function err<E>(error: E): Err<E> {
  return { ok: false, error };
}

/**
 * Builds a CoreError Result.
 *
 * @param kind - Stable failure code.
 * @param message - Human-readable explanation.
 * @returns An err Result carrying CoreError.
 */
export function fail(kind: string, message: string): Err<CoreError> {
  return err({ kind, message });
}
