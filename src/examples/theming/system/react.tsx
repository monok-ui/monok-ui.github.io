import type { ReactNode } from 'react';
import { Theme } from '@monok-ui/sculpted-solid/react';

export default function Root({ children }: { children: ReactNode }) {
  return (
    <Theme preset="matte" mode="system">
      {children}
    </Theme>
  );
}
