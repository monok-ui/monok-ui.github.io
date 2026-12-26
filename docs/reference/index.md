# Reference

Hand-written entries for Monok UI's foundational runtime, token compiler, DOM accessibility helpers, registry schemas, CLI, and MCP server.

## Coverage contract

Every package below is checked bidirectionally in CI using the TypeScript Compiler API: every public export has a hand-written entry, and every entry matches a live public export.

| Module | Exports covered | Extra entries |
| --- | ---: | --- |
| [`@monok-ui/core/kernel`](/reference/core-kernel) | 6 | — |
| [`@monok-ui/core/primitives/presence`](/reference/core-presence) | 6 | — |
| [`@monok-ui/core/input-group`](/reference/core-input-group) | 6 | — |
| [`@monok-ui/core/spinner`](/reference/core-spinner) | 7 | — |
| [`@monok-ui/core/button-group`](/reference/core-button-group) | 7 | — |
| [`@monok-ui/core/http-header`](/reference/core-http-header) | 4 | — |
| [`@monok-ui/core/etag`](/reference/core-etag) | 4 | — |
| [`@monok-ui/core/semver-2`](/reference/core-semver-2) | 3 | — |
| [`@monok-ui/core/json-pointer`](/reference/core-json-pointer) | 5 | — |
| [`@monok-ui/core/mime-type`](/reference/core-mime-type) | 3 | — |
| [`@monok-ui/core/drawer-mode`](/reference/core-drawer-mode) | 8 | — |
| [`@monok-ui/core/external-link-rel`](/reference/core-external-link-rel) | 2 | — |
| [`@monok-ui/core/base64-url`](/reference/core-base64-url) | 2 | — |
| [`@monok-ui/core/csp-nonce`](/reference/core-csp-nonce) | 2 | — |
| [`@monok-ui/core/number-field`](/reference/core-number-field) | 7 | — |
| [`@monok-ui/core/accept-language`](/reference/core-accept-language) | 3 | — |
| [`@monok-ui/core/fieldset`](/reference/core-fieldset) | 6 | — |
| [`@monok-ui/core/safe-origin`](/reference/core-safe-origin) | 3 | — |
| [`@monok-ui/core/separator`](/reference/core-separator) | 4 | — |
| [`@monok-ui/core/csp-policy`](/reference/core-csp-policy) | 5 | — |
| [`@monok-ui/core/progress-label`](/reference/core-progress-label) | 3 | — |
| [`@monok-ui/core/range-header`](/reference/core-range-header) | 2 | — |
| [`@monok-ui/core/kbd-chord`](/reference/core-kbd-chord) | 3 | — |
| [`@monok-ui/core/link-header`](/reference/core-link-header) | 4 | — |
| [`@monok-ui/core/skeleton-a11y`](/reference/core-skeleton-a11y) | 3 | — |
| [`@monok-ui/core/content-encoding`](/reference/core-content-encoding) | 1 | — |
| [`@monok-ui/core/highlight-match`](/reference/core-highlight-match) | 3 | — |
| [`@monok-ui/core/hsts-header`](/reference/core-hsts-header) | 3 | — |
| [`@monok-ui/core/vary-header`](/reference/core-vary-header) | 3 | — |
| [`@monok-ui/core/download-trigger`](/reference/core-download-trigger) | 3 | — |
| [`@monok-ui/core/http-status`](/reference/core-http-status) | 4 | — |
| [`@monok-ui/core/aspect-crop`](/reference/core-aspect-crop) | 4 | — |
| [`@monok-ui/tokens`](/reference/tokens) | 19 | — |
| [`@monok-ui/dom`](/reference/dom) | 38 | — |
| [`@monok-ui/registry-schema`](/reference/registry-schema) | 42 | — |
| [`@monok-ui/cli`](/reference/cli) | 31 | 10 CLI commands |
| [`@monok-ui/mcp`](/reference/mcp) | 16 | 5 MCP tools |
| **Total** | **275** | **15** |

For component manifests across React, Vue, Angular, React Native, uni-app, Light DOM Web Components, and native Swift/Kotlin services, browse the live [Marketplace Catalog ↗](https://monok-ui.github.io/marketplace/website/).

For conceptual explanations, start in [Learn](/learn/).
