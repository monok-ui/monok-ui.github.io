# Monok UI Glossary

Canonical terms used across the Monok UI documentation site. Use each term in this single sense and casing.

- **Artifact**: An installable registry payload (`source`, `package`, or `uni-module`) described by a `monok.manifest.json`.
- **Aside**: A collapsible `<details>` block in Learn holding depth that a first-time reader can skip.
- **Behavior Contract**: A versioned interaction, keyboard, and accessibility specification (for example `@monok/dialog@1`). A Behavior Contract owns no visual styling.
- **Component**: A user problem or UI pattern (for example `button`, `sheet`, `flight-card`, `ai-message`).
- **Design Pack**: A cohesive visual language owning scoped CSS tokens (`--mk-<design>-*`), motion curves, and Material Primitives (for example `Sculpted Solid`, `Editorial`, and `Liquid Glass`).
- **Entry**: A hand-written Reference heading documenting one public export, CLI command, or MCP tool. Its anchor equals the export name.
- **Fold**: Hidden boilerplate lines inside a code example that expand on click while remaining part of typechecking.
- **Home**: The single heading in Learn or Reference that owns a fact. Other pages link to it instead of restating it.
- **Implementation**: A concrete `(Component × Design Pack × Target)` realization declared inside a manifest.
- **Live Announcer**: The per-document screen-reader singleton in `@monok-ui/dom` that alternates a trailing zero-width space (`\u200B`) to re-announce repeated messages.
- **Lockfile**: `monok.lock`, recording installed artifact versions, targets, and SHA-256 file hashes for deterministic diffing.
- **Machine**: A zero-DOM finite state store created with `createStoreMachine` that commits state before notifying subscribers.
- **Mode**: A distinct way to use Monok UI, such as CLI, React, Vue, Angular, React Native, uni-app, Web Components, or MCP.
- **Native Service**: A data-driven OS capability (`Haptics`, `ActionSheet`, `Semver`, and 35 sibling modules) shared in pure Swift and Kotlin inside `MonokNativeCore`.
- **Overlay Manager**: The per-document coordinator in `@monok-ui/dom` handling Escape routing, ref-counted scroll locking, focus trapping, and background `inert`.
- **Preset**: A named color theme (with optional corner-radius tweaks) inside a single Design Pack, such as `crisp`, `matte`, or `warm` in `Sculpted Solid`. Presets share the parent Design Pack's typography, spacing, elevation model, and motion curves.
- **Registry**: The Git-driven directory of MIT manifests (`registry/manifests/`), generated `registry/index.json`, and `registry/llms.txt`.
- **Tier 1 Target**: An official first-class framework target: React Web, Vue Web, Angular Signals, React Native, and uni-app.
- **Tier 2 Target**: The non-destructive Light DOM Web Components compatibility layer (`@monok-ui/wc`) for Svelte 5, SolidJS, Astro, and Vanilla HTML.
- **Verification Record**: Independent evidence bound to `(artifactId, version, integrity, target)` assigning a tier (`community`, `verified`, `curated`, or `official`).
