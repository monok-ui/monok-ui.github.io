import type { ReactNode } from 'react';
import { ScrollArea } from '@monok-ui/liquid-glass/react';

interface GlassScrollAreaProps {
  children?: ReactNode;
}

export function GlassScrollArea({ children }: GlassScrollAreaProps) {
  return (
    <ScrollArea bar={68} className="lg-scroll" tabIndex={0}>
      {children}
    </ScrollArea>
  );
}
