import type { ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { MonokNativeProvider } from '@monok-ui/react-native';

export default function Example({ children }: { children: ReactNode }) {
  const scheme = useColorScheme();

  return (
    <MonokNativeProvider preset="matte" mode={scheme === 'dark' ? 'dark' : 'light'}>
      {children}
    </MonokNativeProvider>
  );
}
