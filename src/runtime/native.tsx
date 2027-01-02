import { useSyncExternalStore, type ComponentType } from 'react';
import * as ReactNative from 'react-native-web';
import { setRnPrimitives } from '@monok-ui/adapters/react-native';
import { Theme } from '@monok-ui/sculpted-solid/react-native';
import { readMode, subscribeToMode } from './design';

// Metro defines `global` in apps, and the animations of react-native-web use it.
(globalThis as { global?: typeof globalThis }).global ??= globalThis;

/** Apps find these with `require`, which a browser does not have. */
setRnPrimitives({
  ...ReactNative,
  I18nManager: { getConstants: () => ({ isRTL: false }) },
  BackHandler: { addEventListener: () => ({ remove() {} }) },
} as never);

/** Puts a React Native example on a phone screen that follows the color mode of the site. */
export function onPhone(Example: ComponentType): ComponentType {
  return function Phone() {
    const mode = useSyncExternalStore(subscribeToMode, readMode, () => 'light' as const);
    return (
      <Theme mode={mode}>
        <ReactNative.ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
          <Example />
        </ReactNative.ScrollView>
      </Theme>
    );
  };
}
