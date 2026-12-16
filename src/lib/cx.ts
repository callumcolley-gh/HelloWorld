/** Join class names, dropping falsy values. Avoids a dependency for a one-liner. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
