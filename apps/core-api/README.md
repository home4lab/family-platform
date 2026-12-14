# Core identity components

This package implements a provider-neutral identity handler, PostgreSQL identity lookup, Supabase verification interfaces, SDK bridge and a request router for the v1 GET /api/v1/me contract. It is not a deployed HTTP service. Verification depends on a trusted server-only provider adapter, including authoritative session validity; no permissive fallback is provided. Test fakes are not production adapters.

## Component quality gates

Requirements: Node.js 24.x, npm 10.9.2, TypeScript 5.8.3 (locked dev dependency). Use the exact npm version specified in package.json.

From this directory:

```sh
node --version
npm --version
npm ci
npm run lint
npm run typecheck
npm run build
npm test
```

The lint script uses TypeScript compiler diagnostics for unused symbols, missing returns and switch fallthrough, plus Node syntax checks for the current JavaScript test files. It is a lightweight component lint gate, not an ESLint policy. The test script builds before running all *.test.mjs files. Commit both the manifest and the lockfile; do not commit node_modules or dist.

All tests use synthetic dependencies. They cover credential rejection, verified claim checks, session rejection, identity resolution and generic error handling. They do not prove live SDK verification, database migration or RLS behavior, actual provider revocation, browser cookies, CSRF, PKCE or SSO. Those require separate integration acceptance before production use.

No deployment or production migration is performed by these commands. The toolchain change can be rolled back by reverting the configuration commits; the API contract and database schema are unchanged.
