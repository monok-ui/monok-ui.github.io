import { useSyncExternalStore, type ComponentType } from 'react';
import * as ReactNative from 'react-native-web';
import { liquidGlass } from '@monok-ui/design-liquid-glass/rn';
import { MonokNativeProvider, setRnPrimitives } from '@monok-ui/react-native';
import { readDesign, readDesignOnServer, readMode, readModeOnServer, subscribeToDesign, subscribeToMode } from './design';

// Metro defines `global` in apps, and the animations of react-native-web use it.
(globalThis as { global?: typeof globalThis }).global ??= globalThis;

/** Apps find these with `require`, which a browser does not have. */
setRnPrimitives({
  ...ReactNative,
  I18nManager: { getConstants: () => ({ isRTL: false }) },
  BackHandler: { addEventListener: () => ({ remove() {} }) },
} as never);

const glassDesign = liquidGlass();

/** Puts a React Native example on a phone screen that follows the color mode and design style of the site. */
export function onPhone(Example: ComponentType): ComponentType {
  return function Phone() {
    const mode = useSyncExternalStore(subscribeToMode, readMode, readModeOnServer);
    const design = useSyncExternalStore(subscribeToDesign, readDesign, readDesignOnServer);
    const glassBg =
      design === 'glass'
        ? {
            backgroundImage:
              mode === 'dark'
                ? 'linear-gradient(135deg, #131826 0%, #1d182b 50%, #112029 100%)'
                : 'linear-gradient(135deg, #e7edf8 0%, #f1eef9 50%, #e6f2f5 100%)',
          }
        : undefined;
    return (
      <MonokNativeProvider mode={mode} design={design === 'glass' ? glassDesign : undefined}>
        <ReactNative.ScrollView
          style={glassBg as never}
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}
        >
          <Example />
        </ReactNative.ScrollView>
      </MonokNativeProvider>
    );
  };
}
