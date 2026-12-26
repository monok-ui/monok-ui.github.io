# Vue Quick Start

Render a scoped `MonokProvider` and `MkButton` in Vue 3.5+ using `@monok-ui/vue`.

## 1. Install packages

```sh
pnpm add @monok-ui/vue @monok-ui/core @monok-ui/dom @monok-ui/styles
```

## 2. Load the compiled stylesheet

```ts
import '@monok-ui/styles/monok.css';
```

## 3. Render `MkButton` inside `MonokProvider`

Pass a single handler via `@press` or `onPress` so Vue does not double-fire the callback (see [Vue adapter behavior](/learn/cross-platform-adapters#vue)):

```vue
<script setup lang="ts">
import { MkButton, MonokProvider } from '@monok-ui/vue';

async function handleSave() {
  await Promise.resolve();
}
</script>

<template>
  <MonokProvider design="solid" preset="matte" mode="light">
    <MkButton variant="primary" size="md" :on-action="handleSave">
      Save changes
    </MkButton>
  </MonokProvider>
</template>
```

## 4. Connect a custom Machine

To wire any zero-DOM [Machine](/learn/headless-core#store-machine) from `@monok-ui/core` into Vue props, normalize part attributes with [`toVueProps`](/reference/dom#toVueProps):

```ts
import { connectButtonBehavior, toVueProps } from '@monok-ui/dom';
import { createButtonBehavior } from '@monok-ui/core';

const machine = createButtonBehavior({ disabled: false });
const parts = connectButtonBehavior(machine.getSnapshot(), machine.send);
const rootProps = toVueProps(parts.root);

console.log(rootProps);
```
