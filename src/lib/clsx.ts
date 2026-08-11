/**
 * Minimal classname joiner — filters out falsy values. Avoids a dependency for
 * the small amount of conditional-class work this app needs.
 */
export type ClassValue = string | number | false | null | undefined;

export function clsx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
