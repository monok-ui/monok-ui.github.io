import { useSyncExternalStore, type ComponentType, type ReactNode } from 'react';
import * as glass from '@monok-ui/liquid-glass/react';
import * as solid from '@monok-ui/sculpted-solid/react';
import type { DesignStyle } from '../lib/designs';
import { readMode, readModeOnServer, subscribeToMode } from './design';

const themes = { solid: solid.Theme, glass: glass.Theme };

/** Gives components of a style the color mode of the site. They would follow the system by themselves. */
export function Stage({ design, children }: { design: DesignStyle['id']; children: ReactNode }) {
  const mode = useSyncExternalStore(subscribeToMode, readMode, readModeOnServer);
  const Theme = themes[design];
  return <Theme mode={mode}>{children}</Theme>;
}

/** Controls of the site itself: header selects, search and the phone menu. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return <Stage design="solid">{children}</Stage>;
}

export function onStage(Example: ComponentType, design: DesignStyle['id']): ComponentType {
  return function StagedExample() {
    return (
      <Stage design={design}>
        <Example />
      </Stage>
    );
  };
}
