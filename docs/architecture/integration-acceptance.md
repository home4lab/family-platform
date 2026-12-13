# Platform integration acceptance criteria
This checklist applies existing v1 contracts; it does not amend them or authorize a production release. See [authentication](../contracts/authentication.md), [workspace](../contracts/workspace.md), [API](../contracts/api.md), [design system](../contracts/design-system.md), [migrations](migrations.md), and [module ownership](ownership.md).

## Integration stages
1. Foundation: reviewed contract-compatible Core and UI components; pinned Node 24/npm toolchain and applicable lint, typecheck, build and tests. Isolated non-runtime components may be reviewed separately, with explicit limitations and no production wiring.
2. Mock consumer: Hub shell and domain adapters may use synthetic identity/workspace/entitlements and versioned fixtures. Mock mode must be visibly development-only and excluded from production authorization paths.
3. Live identity: verified provider adapter, authoritative session validity, stable issuer/subject mapping, reviewed database grants and migration tests; browser cookie, CSRF, PKCE and redirect boundary before browser integration.
4. Live workspace: active membership and resource-scoped authorization on each request; atomic invitation acceptance, last-owner invariant, revocation and personal/shared isolation. CE multi-member remains available.
5. Live entitlements: server-resolved per workspace/action; unavailable premium entitlement denies premium actions, not unrelated CE operations. UI visibility is not authorization.
6. Domain integration: versioned consumer contracts and independent deployment compatibility. Finance remains local-first; cloud import only after explicit opt-in, validated backup compatibility and reconciliation.
7. Release: exact candidate commit, test evidence, owner review, migration and rollback plan, environment isolation and private operational security approval. No public operational metadata.

## Acceptance matrix
| ID | Required evidence | Responsible module |
| --- | --- | --- |
| INT-01 | Valid, invalid, expired, revoked and substituted identity tests; official provider integration; secure browser session flow | Core |
| INT-02 | Clean/prior-schema migration, ordinary-role denial, least-privilege server role and isolated synthetic environment | Core |
| INT-03 | Two synthetic families; cross-family read/write denial, revoked membership denial, role checks, personal resource ownership | Core and domain |
| INT-04 | Single-use recipient-bound invitation; concurrent last-owner and invitation acceptance tests | Core |
| INT-05 | CE multi-member, premium allow/deny, unavailable entitlement isolation, no client authority | Core and Pro |
| INT-06 | API v1 response/error shape, status codes, idempotency, backward-compatible consumer fixtures | Core and consumers |
| INT-07 | Computed tokens, four service palettes, light/dark/system, keyboard, contrast, zoom, mobile, EN/ID, CSP-compatible representative UI | Design and consumers |
| INT-08 | Hub navigation, workspace switching, loading/error states, session expiry and no stale cross-workspace data | Hub |
| INT-09 | Finance offline ledger and existing backup compatibility; opt-in import, duplicate prevention, reconciliation and recovery before cloud integration | Finance |
| INT-10 | Review of exact candidate, actual applicable CI results, security approval and rollback compatibility | QA and module owners |

## Evidence and boundaries
Record candidate SHA, contract version, test command, fixture type, expected/actual outcome, result, reviewer and limitations. Use PASS/FAIL/BLOCKED/N/A; N/A requires rationale and never waives a required control. A passing secret scan is not runtime acceptance. No secrets or real family data in fixtures. Operational topology, private evidence and release decisions belong in restricted systems. Do not expose provider-specific deployment information. No cross-module implementation changes without affected owner coordination.
