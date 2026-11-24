/**
 * Join class names, dropping falsey values.
 * A tiny helper so components stay readable without extra dependencies.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
