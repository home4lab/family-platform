# Module ownership
| Module | Owned paths / repository | Responsibility |
| --- | --- | --- |
| Architecture | docs/, AGENTS.md, contract definitions | Architecture, governance and contract review |
| Core Platform | apps/core-api, packages/core-client, db/core, core tests | Identity, workspace and entitlements |
| Design System | packages/ui, package tests and docs | Shared UI |
| Family Hub | apps/hub | Application shell and navigation |
| Finance | family-finance | Finance domain |
| Activity | Activity domain | Activity data and workflows |
| Education | Education domain | Education data and workflows |
| QA/DevOps | .github/workflows, integration test harness | Quality gates and deployment |
| Pro/Billing | Separate private implementation | Proprietary features; Core owns public entitlement endpoint |

Contract changes require architecture and affected owner review. Core owns core migration numbering and schema; domain owners own their schemas. Coordinate overlapping paths before changes. Use feature branches, versioned contracts and passing checks. Mock adapters are for development only, never production bypasses. Operational assignments, internal schedules and dependency tracking belong in an approved private workspace under the [publication policy](../security/classification.md).
