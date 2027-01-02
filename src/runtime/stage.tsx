import { useSyncExternalStore, type ComponentType, type ReactNode } from 'react';
import type { DesignStyle } from '../lib/designs';
import { readMode, readModeOnServer, subscribeToMode } from './design';

/** Gives components of a style the color mode of the site through `data-theme` (and `.mk-island` for Cozy Island). */
export function Stage({ design = 'island', children }: { design?: DesignStyle['id']; children: ReactNode }) {
  const mode = useSyncExternalStore(subscribeToMode, readMode, readModeOnServer);
  const island = design === 'island';
  return (
    <div
      data-style-stage=""
      className={island ? 'mk-island' : undefined}
      data-theme={mode === 'system' ? undefined : mode}
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        placeItems: 'center',
        width: '100%',
        ...(island ? { fontFamily: 'Nunito, system-ui, sans-serif', color: 'var(--mk-island-text-color)' } : {}),
      }}
    >
      {children}
    </div>
  );
}

export function onStage(Example: ComponentType, design?: DesignStyle['id']): ComponentType {
  return function StagedExample() {
    return (
      <Stage design={design}>
        <Example />
      </Stage>
    );
  };
}
