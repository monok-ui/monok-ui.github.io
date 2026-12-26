# Web Components Quick Start

Enhance server-rendered or framework-owned markup with non-destructive Light DOM Web Components from `@monok-ui/wc` ([Tier 2 Target](/learn/architecture#two-tier-targets)).

## 1. Install packages

```sh
pnpm add @monok-ui/wc @monok-ui/styles
```

## 2. Register an element side-effect module

Import only the elements you use. Bundlers preserve `/register` modules via `sideEffects` (see [Web Components adapter](/learn/cross-platform-adapters#web-components)):

```ts
import '@monok-ui/styles/monok.css';
import '@monok-ui/wc/button/register';
```

## 3. Enhance existing HTML

Wrap semantic HTML elements without losing SSR output or framework ownership:

```html
<div data-mk-design="solid" data-mk-preset="crisp" data-mk-mode="light">
  <mk-wc-button variant="primary">
    <button type="button">Save changes</button>
  </mk-wc-button>
</div>
```

Works identically inside Svelte 5, SolidJS, Astro, Angular, and plain HTML pages. See the [live interop demos ↗](https://monok-ui.github.io/marketplace/website/#live-galleries).
