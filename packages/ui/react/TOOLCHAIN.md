# React build validation proposal

This configuration is a candidate, not a released package. Node 24 and npm are required. From packages/ui, after dependency review and registry access, install exact development versions compatible with the Finance baseline:

```sh
npm install --save-dev --save-exact react@19.2.3 react-dom@19.2.3 typescript@5.9.3 @types/react@19.2.2 @types/react-dom@19.2.2
npm ci
npm run lint
node --test tests/tokens.test.mjs tests/component-source.test.mjs
npm exec -- tsc -p tsconfig.react.json --noEmit
npm exec -- tsc -p tsconfig.react.json
node --test tests/react-render.test.mjs
```

Review dependency integrity and advisories before committing the generated lockfile. The versions above are proposed, not verified against the registry in this change. Do not publish generated dist or claim successful build until validated. A subsequent change must establish React peer dependency, package exports, build scripts, client boundaries for Next.js consumers and package version after successful install and tests. Browser keyboard and accessibility tests remain separate from server rendering. No network or storage behavior is introduced.
