# Engineering session ownership
| Session | Owned paths / repository | First task | Dependency |
| --- | --- | --- | --- |
| Lead Architect | docs/, AGENTS.md, contract definitions, governance | CORE-00 and ADR review | owner |
| Core Platform | apps/core-api, packages/core-client, db/core, core tests | CORE-01 identity/session | baseline |
| Design System | packages/ui, design tests and docs under package | DS-01 tokens/primitives | baseline |
| Family Hub | apps/hub | HUB-01 shell/service registry with mock adapters | baseline; live core and UI later |
| Finance | family-finance | FIN-01 local-first compatibility audit | baseline; live integration later |
| Activity | future family-activity | ACT-01 domain design/mock | baseline |
| Education | future family-education | EDU-01 domain design/mock | baseline |
| QA/DevOps | .github/workflows, integration test harness, deployment docs | QA-01 quality gates | baseline |
| Pro/Billing | private family-platform-pro; Core owns public entitlement endpoint | PRO-01 entitlement adapter design | baseline; no proprietary code in public repo |

Logical session roles are not GitHub identities. Repository owner @home4lab is interim CODEOWNER; owner can assign separate reviewers later. Contract changes require Lead Architect and affected owners; Core owns migration numbering and schema changes for core only; domain owners own their schemas. No other session edits the same path without coordination. Start with isolated feature branches from merged baseline. Mock adapters are permitted, never production bypasses. Core sequence: CORE-01 identity, CORE-02 workspace, CORE-03 entitlements; each a separate PR. Design, Hub shell, domain audits, QA can proceed in parallel. Integration waits for versioned contracts and passing checks.
