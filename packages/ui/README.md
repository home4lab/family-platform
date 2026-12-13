# Family UI foundation (0.1.0)

Dependency-free CSS foundation for Community and Pro. Import tokens.css then primitives.css. Apply data-family-service (hub, finance, activity, education) and data-family-theme (light, dark, system) to the same application root (prefer html). Omit theme to follow system on html. The consumer owns persistence of the user preference; no browser storage or auth logic is included. Nested independent theme roots are not supported in this release.

Use native button, input and section elements with family-button, family-field and family-card classes. Consumers supply labels, accessible names, localized text and validation messages; English default, Indonesian supported by consumers. Use semantic CSS custom properties, not service-specific color constants. No API, database or entitlement changes. UI visibility never authorizes access.

Run npm test in this directory (Node 24). Tests check declaration presence and WCAG contrast math, not computed CSS or browser behavior. No compilation required for CSS-only package. Browser keyboard, zoom, responsive, both locales and visual acceptance remain required before adoption. Palette values are candidates pending visual review. No application migration in this release.
