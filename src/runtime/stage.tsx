import { useSyncExternalStore, type ComponentType, type ReactNode } from 'react';
import { Theme } from '@monok-ui/sculpted-solid/react';
import type { DesignStyle } from '../lib/designs';
import { readMode, readModeOnServer, subscribeToMode } from './design';

/** Gives components of a style the color mode of the site. They would follow the system by themselves. */
export function Stage({ design, children }: { design: DesignStyle['id']; children: ReactNode }) {
  const mode = useSyncExternalStore(subscribeToMode, readMode, readModeOnServer);
  if (design === 'solid') return <Theme mode={mode}>{children}</Theme>;
  // The other styles need no provider. They follow the nearest `data-theme`. This element needs a box of its own:
  // `client:visible` watches it, and an example inside `display: contents` would never start.
  // With its class, plain text in an example of Cozy Island has the font and the color of the style.
  return (
    <div data-style-stage="" className={design === 'island' ? 'mk-island' : undefined} data-theme={mode === 'system' ? undefined : mode} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', placeItems: 'center', width: '100%' }}>
      {children}
    </div>
  );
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
