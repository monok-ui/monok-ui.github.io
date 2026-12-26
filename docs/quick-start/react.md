# React Quick Start

Render a themed `Button` inside a [Design Pack](/learn/tokens-and-design-packs#design-pack) scope in React 18 or 19 using `@monok-ui/react`.

## 1. Install packages

```sh
pnpm add @monok-ui/react @monok-ui/core @monok-ui/dom @monok-ui/styles
```

## 2. Import the compiled stylesheet

Load the default `Sculpted Solid` stylesheet in your application entry:

```ts
import '@monok-ui/styles/monok.css';
```

## 3. Wrap your tree in `MonokProvider`

Scope your root to a [Design Pack](/learn/tokens-and-design-packs#design-pack) and [Preset](/learn/tokens-and-design-packs#presets), then render `Button`:

```tsx
import React from 'react';
import { Button, MonokProvider } from '@monok-ui/react';

export function QuickStartReact(): React.JSX.Element {
  return (
    <MonokProvider design="solid" preset="crisp" mode="light">
      <Button
        variant="primary"
        size="md"
        loadingLabel="Saving..."
        doneLabel="Saved"
        onPress={async () => {
          await Promise.resolve();
        }}
      >
        Save changes
      </Button>
    </MonokProvider>
  );
}
```

## 4. Check keyboard and overlay integration

For custom overlays or hotkeys in React, connect your [Machine](/learn/headless-core#store-machine) using [`bindDialogDocumentEffects`](/reference/dom#bindDialogDocumentEffects) and [`bindHotkeys`](/reference/dom#bindHotkeys). Read [Cross-Platform Adapters](/learn/cross-platform-adapters#react) for details on StrictMode safety and `'use client'` boundaries.
