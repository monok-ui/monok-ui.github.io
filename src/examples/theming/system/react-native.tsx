import type { ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Theme } from '@monok-ui/sculpted-solid/react-native';

export default function Example({ children }: { children: ReactNode }) {
  const scheme = useColorScheme();

  return (
    <Theme preset="matte" mode={scheme === 'dark' ? 'dark' : 'light'}>
      {children}
    </Theme>
  );
}
