# React Native Quick Start

Render `Button` and `Switch` inside `MonokNativeProvider` using `@monok-ui/react-native`.

## 1. Install packages

```sh
pnpm add @monok-ui/react-native @monok-ui/core @monok-ui/styles
```

To invoke shared iOS/Android [Native Services](/learn/native-services#monok-native-core), install `@monok-ui/rn-native` in your Expo Dev Client project.

## 2. Wrap the app root in `MonokNativeProvider`

Mounting without `MonokNativeProvider` logs a dev-mode warning for missing portal hosts (see [React Native adapter](/learn/cross-platform-adapters#react-native)).

```tsx
import React from 'react';
import { Button, MonokNativeProvider, Switch } from '@monok-ui/react-native';

export function QuickStartNative(): React.JSX.Element {
  return (
    <MonokNativeProvider>
      <Switch defaultChecked label="Haptic feedback" />
      <Button variant="primary" size="md" onPress={() => undefined}>
        Continue
      </Button>
    </MonokNativeProvider>
  );
}
```

## 3. Compute rubber-band sheet overscroll

Use `computeRubberBandOffset` directly in custom gesture worklets without triggering JS state updates:

```ts
import { computeRubberBandOffset } from '@monok-ui/react-native';

const offset = computeRubberBandOffset(-48);
console.log(offset);
```
