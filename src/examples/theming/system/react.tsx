import type { ReactNode } from 'react';
import { ThemeProvider } from '@monok-ui/cozy-island/react';

export default function Root({ children }: { children: ReactNode }) {
  return <ThemeProvider theme="system">{children}</ThemeProvider>;
}
