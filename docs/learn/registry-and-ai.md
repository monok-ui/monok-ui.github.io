# Registry & AI Layer

Distributing cross-platform components through ad-hoc copy-paste snippets leaves teams without integrity checks, upgrade diffs, or machine-readable guidance for coding agents.

## The problem

Install scripts create supply-chain risk. Missing metadata causes AI agents to pick deprecated components, ignore native rebuild requirements, or omit required fallbacks.

## The Registry {#registry}

Monok UI keeps every discoverable [Artifact](/learn/architecture#domain-entities) as a validated MIT JSON manifest under `registry/manifests/`. Running the index builder emits two static files:

- `registry/index.json` — compact searchable catalog ([`RegistryIndex`](/reference/registry-schema#RegistryIndex)).
- `registry/llms.txt` — compact AI discovery digest produced by [`generateLlmsTxt`](/reference/mcp#generateLlmsTxt).

Every manifest is validated by [`validateManifest`](/reference/registry-schema#validateManifest), enforcing `license: "MIT"`, a mandatory `ai` block ([`ManifestAiMetadata`](/reference/registry-schema#ManifestAiMetadata)), safe relative paths ([`isSafeRelativePath`](/reference/registry-schema#isSafeRelativePath)), and zero install scripts.

## Lockfile & Verification Records {#lockfile}

When [`addComponent`](/reference/cli#addComponent) installs source files, it writes `monok.lock` ([`MonokLockfile`](/reference/registry-schema#MonokLockfile)) with SHA-256 digests calculated by [`sha256Buffer`](/reference/cli#sha256Buffer). Running [`getProjectStatus`](/reference/cli#getProjectStatus) or [`diffProject`](/reference/cli#diffProject) reveals local edits cleanly.

## Verification Record {#verification-record}

Independent marketplace checks produce a [`VerificationRecord`](/reference/registry-schema#VerificationRecord) bound to `(artifactId, version, integrity, target)` and validated with [`validateVerificationRecord`](/reference/registry-schema#validateVerificationRecord). Highest tier is one of `community`, `verified`, `curated`, or `official`.

## CLI & MCP server {#cli-and-mcp}

- `@monok-ui/cli` provides 10 commands exposed via [`runCli`](/reference/cli#runCli) and programmatic helpers documented in [CLI Reference](/reference/cli).
- `@monok-ui/mcp` provides a read-only JSON-RPC 2.0 stdio server ([`startStdioServer`](/reference/mcp#startStdioServer)) exposing 5 tools in [`MCP_TOOL_DEFINITIONS`](/reference/mcp#MCP_TOOL_DEFINITIONS).
- Official Agent Skills (`skills/monok-use` and `skills/monok-author`) teach coding agents the exact authoring and verification workflow.

## What this unlocks

You now hold the full conceptual model of Monok UI. Pick a task in [Guides](/guides/coexist-design-packs) or inspect exact signatures in [Reference](/reference/).
