import type { ReactNode } from 'react';
import { MonokProvider } from '@monok-ui/react';

export default function Root({ children }: { children: ReactNode }) {
  return (
    <MonokProvider preset="matte" mode="system">
      {children}
    </MonokProvider>
  );
}
