# Architecture & Entities

Adding a new component or visual style turns chaotic when runtimes know about specific marketplace widgets or themes.

## The problem

In tightly coupled UI kits, adding a new theme or community card requires editing central enums inside the core package. Every downstream package then rebuilds for an unrelated visual addition.

## The six-layer model {#six-layers}

Monok UI enforces a strict inward dependency flow: **Marketplace knows Components → Components know Runtime → Runtime never knows which Components or Design Packs exist.**

```mermaid
flowchart TD
  L6["Layer 6: Marketplace Site (website/, GitHub Issues)"]
  L5["Layer 5: AI-Native Layer (@monok-ui/mcp, llms.txt, Skills)"]
  L4["Layer 4: Registry & CLI (registry/, @monok-ui/cli, registry-schema)"]
  L3["Layer 3: Implementations & Design Packs (Sculpted Solid, Editorial, Liquid Glass)"]
  L2["Layer 2: Connectors & Adapters (@monok-ui/dom, react, vue, angular, wc, mp, rn)"]
  L1["Layer 1: Zero-DOM Core & Native Core (@monok-ui/core, Swift/Kotlin MonokNativeCore)"]
  L6 --> L5 --> L4 --> L3 --> L2 --> L1
```

## Core domain entities {#domain-entities}

| Entity | Role | Example |
| --- | --- | --- |
| **Component** | A user problem or UI pattern | `button`, `sheet`, `flight-card` |
| **Behavior Contract** | Required interaction, keyboard, and a11y semantics | `@monok/dialog@1` |
| **Design Pack** | Visual language, scoped tokens, motion curves, and Material Primitives | `Sculpted Solid`, `Editorial`, `Liquid Glass` |
| **Implementation** | Concrete `(Component × Design Pack × Target)` realization | `rn-ios` Liquid Glass Button |
| **Artifact** | Installable payload (`source`, `package`, or `uni-module`) | TSX source, Vue SFC, `uni_modules` |
| **Verification Record** | Independent evidence bound to `(artifactId, version, integrity, target)` | `community`, `verified`, `curated`, `official` |

## Two-tier platform governance {#two-tier-targets}

- **Tier 1 Targets**: Official first-class adapters for React Web, Vue Web, Angular Signals, React Native, and uni-app (`h5`, `mp-weixin-webview`, `mp-weixin-skyline`, `mp-alipay`, `app-vue-ios`, `app-vue-android`).
- **Tier 2 Targets**: Non-destructive Light DOM Web Components (`@monok-ui/wc`) for Svelte 5, SolidJS, Astro, and Vanilla HTML. Complex widgets such as `Select`, `Combobox`, and `Form` use dedicated framework adapters or headless primitives.

<details class="mk-aside">
<summary>Aside: Why no closed enums in core?</summary>
<div>
<p>Open string identifiers allow community Design Packs and Components to ship in external repositories without patching <code>@monok-ui/core</code> or <code>@monok-ui/tokens</code>. Closed unions exist only in schema validators that enforce runtime protocol values such as <code>TARGET_FRAMEWORKS</code>.</p>
</div>
</details>

## What this unlocks

Next, learn how Layer 1 runs framework-free interaction logic in [Headless Core](/learn/headless-core).
