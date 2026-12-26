# Coexist multiple Design Packs on one page

Render `Sculpted Solid`, `Editorial`, and `Liquid Glass` components inside the same React tree without CSS variable collisions.

Assumes [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack) and [DOM & Accessibility](/learn/dom-and-accessibility#overlay-manager).

## 1. Load each Design Pack stylesheet

Import the compiled CSS for each pack you want to render:

```ts
import '@monok-ui/design-sculpted-solid/index.css';
import '@monok-ui/design-editorial/index.css';
import '@monok-ui/design-liquid-glass/index.css';
```

## 2. Wrap each region in `MonokProvider`

Each `MonokProvider` sets `data-mk-design`, `data-mk-preset`, and `data-mk-mode` on its container so `--mk-<design>-*` tokens stay isolated:

```tsx
import React from 'react';
import { Button, MonokProvider } from '@monok-ui/react';

export function CoexistShowcase(): React.JSX.Element {
  return (
    <main>
      <MonokProvider design="solid" preset="crisp" mode="light">
        <Button variant="primary">Sculpted Solid</Button>
      </MonokProvider>
      <MonokProvider design="editorial" preset="default" mode="light">
        <Button variant="surface">Editorial</Button>
      </MonokProvider>
      <MonokProvider design="glass" preset="default" mode="dark">
        <Button variant="primary">Liquid Glass</Button>
      </MonokProvider>
    </main>
  );
}
```

## 3. Keep overlays coordinated

Mount dialogs through [`bindDialogDocumentEffects`](/reference/dom#bindDialogDocumentEffects) so Escape routing and scroll locking stay shared through [`getOverlayManager`](/reference/dom#getOverlayManager) across all three packs.

See the live prototype at [3-Design-Pack Coexistence ↗](https://monok-ui.github.io/marketplace/examples/marketplace-catalog.html).
