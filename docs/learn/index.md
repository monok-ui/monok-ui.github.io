# Why Monok UI

Shipping the same UI patterns across React, Vue, Angular, React Native, and Mini-Programs usually produces five separate component libraries that drift apart within months.

## The problem

Teams hit four recurring failures when they copy components between frameworks:

1. **Behavior drift.** Escape-key layering, IME guards, and controlled-prop synchronization get fixed in React but remain broken in Vue, Angular, or WeChat Mini-Programs.
2. **Design-language lock-in.** Visual tokens bleed into state machines, so adopting a second look requires forking every component.
3. **Platform gaps.** Native iOS/Android utilities get re-implemented per widget, causing duplicate CocoaPods or Kotlin symbols.
4. **AI hallucination.** Coding agents invent prop names and import paths because component metadata lives only in prose docs.

## The solution

Monok UI separates interaction logic from visual rendering, distributes components as declarative MIT manifests, and exposes verified metadata to both humans and AI tools.

- A single zero-DOM kernel powers behavior across every JavaScript runtime.
- Scoped [Design Packs](#design-pack-preview) coexist on one page without token collisions.
- Shared pure Swift and Kotlin modules back React Native and uni-app without symbol duplication.
- A static [Registry](/learn/registry-and-ai#registry), CLI, and stdio MCP server let agents inspect exact manifests before writing code.

## Explicit scope boundary {#design-pack-preview}

Monok UI focuses on foundational UI primitives, forms, overlays, AI/Agent UI, consumer mobile, and productivity SaaS. Charting engines and rich-text WYSIWYG editors stay out of scope so teams can compose dedicated third-party libraries inside Monok UI layouts.

## What this unlocks

Continue to [Architecture & Entities](/learn/architecture) to see the six-layer dependency model and exact domain vocabulary.
