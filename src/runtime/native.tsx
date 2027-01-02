import type { ComponentType } from 'react';
import * as ReactNative from 'react-native-web';

/** Puts a React Native example on a phone screen. */
export function onPhone(Example: ComponentType): ComponentType {
  return function Phone() {
    return (
      <ReactNative.ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}>
        <Example />
      </ReactNative.ScrollView>
    );
  };
}
