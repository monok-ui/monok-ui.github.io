/// <reference types="astro/client" />

/** Props of React Native 0.71 and newer that the types of react-native-web do not know yet. */
import 'react-native';

declare module 'react-native' {
  interface ViewProps {
    role?: string;
    'aria-label'?: string;
  }
}
