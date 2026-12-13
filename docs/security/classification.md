# Publication and data classification policy
| Class | Examples | Approved storage |
| --- | --- | --- |
| L0 Public | Community source, public contracts, architecture, synthetic tests | Public Git |
| L1 Internal | Engineering assignments, operational roadmaps, deployment procedures | Access-controlled private workspace |
| L2 Confidential | Proprietary source, commercial plans, sensitive infrastructure, undisclosed vulnerability details | Restricted private systems with need-to-know access |
| L3 Restricted | Credentials, signing keys, tokens, real family records, production backups | Secret manager or protected data storage; never Git |

Apply to files, commit messages/history, issues, PRs, comments, attachments, logs, screenshots, build artifacts and releases. Review publication before pushing; default to private review when classification is uncertain. Public architecture must remain secure when implementation is known. CE security features must not be withheld. Never include actual secrets even in private repositories. Use placeholders and synthetic fixtures; environment variables must be populated outside Git. Public client configuration is allowed only after explicit review of its intended exposure; privileged keys never reach clients. Do not copy confidential reports to public issue trackers. Report suspected exposure privately, revoke/rotate affected credentials immediately, assess access and copies, then coordinate any history cleanup with owners; deletion alone does not revoke exposure. No unilateral history rewrites. See [SECURITY.md](../../SECURITY.md).

## Deployment confidentiality
Keep public documentation hosting-agnostic. Provider-specific deployment architecture, project/account identifiers, deployment URLs, preview aliases, environment mappings, integration inventories, build settings, protection settings and operational logs are internal or confidential. Deployment automation and provider-specific configuration belong in restricted operational systems. Only owner-approved public service endpoints may be advertised. Review third-party Git integrations, deployment status links and generated artifacts for unintended disclosure. Do not publish infrastructure inventory or secrets. Public network services may reveal hosting fingerprints; this policy does not guarantee provider anonymity.
