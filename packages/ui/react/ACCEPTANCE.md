# Design System candidate acceptance (contract v1)

## Evidence

Reviewed source snapshot: `94f62774d987f5d73ba3ff5481ea1d4ac2b5653d` (stack #8 / #9 / #11).
The CSS, component source, tests, package metadata and TypeScript configuration were checked against ten Git blob IDs before execution. No real data, credentials, hosting configuration or production integration was used.

| Check | Actual result | Status |
| --- | --- | --- |
| Node 22.16.0 syntax lint and test syntax | Exit 0 | PASS (local only) |
| Token and component-source Node tests | 4 passed, 0 failed | PASS (local only) |
| Accent text contrast | 8 pairs at or above 4.5:1 | PASS |
| Chromium 144 / Playwright 1.57 native HTML/CSS fixture | 256 passed: four services, four modes, two OS preferences, two viewports, EN/ID and two text scales | PASS (CSS only) |
| Existing CSS-only lockfile | npm ci --offline --ignore-scripts exit 0; Node engine warning | PASS (old package only) |
| React lock generation | npm install --package-lock-only returned EAI_AGAIN; root files unchanged | BLOCKED |
| Strict TypeScript | Local TypeScript 5.8.3 exited 2, React/JSX types absent | BLOCKED |
| React render tests | Exit 1 during import, React absent; no render assertions ran | BLOCKED |
| Node 24 React build and clean lockfile install | Not executed | BLOCKED |
| Live React browser testing, visual review, screen readers, cross-browser and consumer integration | Not executed | BLOCKED |

Browser harness uses native HTML and actual candidate CSS with a synthetic CSP nonce; checks computed theme colors, 44px control height, text scaling, overflow, labels, error association, keyboard order, focus visibility, checkbox Space behavior, disabled control and reduced motion. It does not establish full WCAG conformance or React/Next.js integration. The added client entry point and proposed package metadata have not been built or exercised. No release approval is asserted.

## Reproduce

From packages/ui, use Node 24 for mandatory gates. For the dependency-free checks:

```sh
npm ci --ignore-scripts
npm run lint
node --test tests/tokens.test.mjs tests/component-source.test.mjs
```

The optional browser harness requires Python Playwright 1.57.0 and Chromium (installed by the test environment; use CHROMIUM_PATH for a compatible local binary).

```sh
python tests/browser-css-smoke.py
```

See react/TOOLCHAIN.md for candidate activation in an isolated copy, lock generation and strict build. Verify installed versions and approved advisories before committing the generated lock. Re-run on the final exact commit, not only the source snapshot above. INT-07 is partial; INT-10 is blocked. Approval, reviewer identity, CI results, actual React accessibility and rollback review are outstanding. Do not publish or integrate a runtime package until acceptance.
