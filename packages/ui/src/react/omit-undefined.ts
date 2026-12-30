/** The props with `undefined` taken out of each value's type, the keys staying optional. */
type DefinedProps<T extends object> = { [K in keyof T]: Exclude<T[K], undefined> };

/**
 * A shallow copy of `props` without the keys whose value is `undefined`.
 * @param props - the props a wrapper holds for HeroUI, some of them possibly left out by its caller
 * @returns the same props with the left-out ones absent
 */
export function omitUndefined<T extends object>(props: T): DefinedProps<T> {
  // A cast: the filtered entries have exactly the keys of `DefinedProps`, which TypeScript cannot derive from a filter.
  return Object.fromEntries(
    Object.entries(props).filter(([, value]) => value !== undefined),
  ) as DefinedProps<T>;
}
