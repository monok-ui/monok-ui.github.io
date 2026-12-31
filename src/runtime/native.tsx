import { useSyncExternalStore, type ComponentType } from 'react';
import * as ReactNative from 'react-native-web';
import { MonokNativeProvider, setRnPrimitives } from '@monok-ui/react-native';

// Metro defines `global` in apps, and the animations of react-native-web use it.
(globalThis as { global?: typeof globalThis }).global ??= globalThis;

/** Apps find these with `require`, which a browser does not have. */
setRnPrimitives({
  ...ReactNative,
  I18nManager: { getConstants: () => ({ isRTL: false }) },
  BackHandler: { addEventListener: () => ({ remove() {} }) },
} as never);

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-mk-mode'] });
  return () => observer.disconnect();
}
const readMode = () => (document.documentElement.getAttribute('data-mk-mode') === 'dark' ? 'dark' : 'light');
const readOnServer = () => 'light' as const;

/** Puts a React Native example on a phone screen that follows the color mode of the site. */
export function onPhone(Example: ComponentType): ComponentType {
  return function Phone() {
    const mode = useSyncExternalStore(subscribe, readMode, readOnServer);
    return (
      <MonokNativeProvider mode={mode}>
        <ReactNative.ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
          <Example />
        </ReactNative.ScrollView>
      </MonokNativeProvider>
    );
  };
}
