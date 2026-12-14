export {};
// Compatibility bridge for Next.js URLPattern declarations using pinned Node types.
declare global {
  type URLPatternInput = NonNullable<ConstructorParameters<typeof import("node:url").URLPattern>[0]>;
  interface URLPatternOptions extends NonNullable<ConstructorParameters<typeof import("node:url").URLPattern>[1]> {}
}
