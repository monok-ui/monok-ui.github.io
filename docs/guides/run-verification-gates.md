# Run verification gates and conformance tests

Verify package boundaries, token contrast, manifest hashes, adapter invariants, Markdown links, TypeScript types, and Vitest suites before opening a pull request.

Assumes [Architecture & Entities](/learn/architecture#six-layers) and [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## 1. Build, typecheck, and test

```sh
pnpm run build
pnpm run typecheck
pnpm test
```

## 2. Refresh generated Registry files

```sh
pnpm run build:registry
git diff --exit-code registry/index.json registry/llms.txt
```

## 3. Run the 7 mechanical verification gates

```sh
pnpm run verify
```

The command runs:

| Gate | What it enforces |
| --- | --- |
| `agent-notes` | Engineering decision notes carry valid lifecycle folders and links |
| `md-links` | Every relative Markdown link resolves |
| `package-boundaries` | Inward dependency flow only across workspace packages |
| `token-contrast` | WCAG 2.1 AA contrast across Design Pack tokens |
| `registry-exports` | Every manifest export exists in compiled package declarations |
| `manifest-hashes` | Every `files[].source` exists and matches its recorded SHA-256 hash |
| `adapter-invariants` | `'use client'`, IME guards, projection memoization, zero inline physical styles |

## 4. Run the website smoke check

```sh
node website/smoke-check.mjs
```
