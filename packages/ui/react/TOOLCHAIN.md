# React release candidate preparation

The current root package.json and package-lock.json intentionally remain the consistent, dependency-free CSS foundation. The separate react/package-candidate.json is a proposed private React 19 package manifest (0.2.0-rc.1), not the active package. The pins must be checked against the npm registry, compatibility and current advisories before approval. The new react/index.ts provides an explicit client boundary and ESM exports; Next.js consumer behavior is still unverified.

In a clean isolated checkout of this candidate, using Node 24/npm with approved registry access, first review the proposed manifest. Then activate it and generate the lock with npm, not by copying another project's lock:

```sh
cd packages/ui
cp react/package-candidate.json package.json
npm install --package-lock-only --ignore-scripts
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm run build
npm test
npm pack --dry-run
```

Review lockfile resolved URLs, integrity and dependency advisories. Verify all public exports against the built ESM and declaration files; use a representative Next.js consumer with native keyboard/focus and both locales/themes. Run the browser CSS harness described in react/ACCEPTANCE.md as a separate preliminary check. Commit the manifest and generated lock together only after reviewing the actual results. Never commit node_modules or dist. Keep private: true until a separately approved distribution plan. Rollback is the prior CSS-only package; do not expose unverified React exports. No API/database changes or production wiring.
