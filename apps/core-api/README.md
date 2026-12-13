# Identity handler foundation

This is a provider-neutral server-side handler for the authenticated GET /api/v1/me contract, not a running HTTP application. It accepts only a bearer credential for the server-side interface and delegates validation to SessionVerifier and stable issuer/subject resolution to IdentityStore. It never trusts query user IDs, denies missing or expired sessions, returns generic errors, and marks responses no-store.

The verifier is a trusted server-only dependency and MUST implement the full authentication contract, including live session revocation, before use. No default verifier, permissive fallback, browser login, cookie/CSRF/PKCE flow, provider SDK adapter, database mapping, route wiring, or production deployment is included. Test fakes are not production adapters. The identity response must remain within trusted server boundaries until browser session handling is reviewed.

Local component checks using TypeScript 5.8.3 and Node (target baseline Node 24):
```sh
tsc --strict --target ES2022 --module commonjs --lib ES2022,DOM --outDir dist auth.ts
node --test auth.test.mjs
```
Run from this directory. A pinned npm toolchain, lint, Node 24 CI, provider integration and database tests are required before runtime merge. No migration or shared contract change. Rollback is removal of the unused component.
