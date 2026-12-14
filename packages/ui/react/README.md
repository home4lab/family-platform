# React component candidates

These source-only React 19 component candidates build on the CSS foundation. They are not yet exported from the package or published. Import tokens.css, primitives.css and components.css in that order in a consumer that compiles TSX. Import the source from react/components.tsx only for evaluation. Consumer integration, a pinned development toolchain and lockfile, build/type checking, rendering and keyboard tests are required before a release. No package version change yet.

Button defaults to type="button"; use type="submit" explicitly. Native form controls retain native keyboard behavior, support consumer-supplied IDs and accessible descriptions, and display consumer-supplied localized labels/errors. Use Input for text-like inputs and Checkbox for boolean fields. Use native options with Select. Do not pass conflicting ARIA names or IDs. Alert danger uses role="alert" by default; avoid rendering many alerts simultaneously. Badge text must convey meaning without color. EmptyState accepts localized heading, description and optional action. CE/Pro share these primitives; they do not implement authorization.

The consumer owns theme preference, locale, authentication and workspace state. No data, network or storage access. Dialog/menu/focus-trap patterns are excluded from this candidate.
