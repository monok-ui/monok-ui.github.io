import { useMemo, useSyncExternalStore, type ComponentType, type ReactNode } from 'react';
import { MonokDesignContext } from '@monok-ui/react/provider';
import { designsForComponent } from '../lib/designs';
import {
  readDesign,
  readDesignOnServer,
  readMode,
  readModeOnServer,
  resolveStageDesign,
  subscribeToDesign,
  subscribeToMode,
} from './design';

export function useEffectiveDesign(slug?: string) {
  const chosen = useSyncExternalStore(subscribeToDesign, readDesign, readDesignOnServer);
  const mode = useSyncExternalStore(subscribeToMode, readMode, readModeOnServer);
  const supported = slug ? designsForComponent(slug) : undefined;
  const design = resolveStageDesign(chosen, supported);
  return { design, mode };
}

/**
 * Provides the active Design Pack context to portaled overlays (Select, Dialog, Popover, Tooltip)
 * without rendering an extra DOM wrapper that could freeze `data-mk-mode` before client hydration.
 * Inline elements inherit `data-mk-design`, `data-mk-preset`, and `data-mk-mode` from `[data-design-stage]`.
 */
export function DesignStage({ slug, children }: { slug?: string; children: ReactNode }) {
  const { design, mode } = useEffectiveDesign(slug);
  const value = useMemo(() => ({ design: design.id, preset: design.preset, mode }), [design.id, design.preset, mode]);
  return <MonokDesignContext.Provider value={value}>{children}</MonokDesignContext.Provider>;
}

/** Keeps site-chrome controls (header selects, search, mobile menu, home board) on Sculpted Solid while following light/dark mode. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(subscribeToMode, readMode, readModeOnServer);
  const value = useMemo(() => ({ design: 'solid', preset: 'crisp', mode }), [mode]);
  return <MonokDesignContext.Provider value={value}>{children}</MonokDesignContext.Provider>;
}

export function onStage(Example: ComponentType, slug?: string): ComponentType {
  return function StagedExample() {
    return (
      <DesignStage slug={slug}>
        <Example />
      </DesignStage>
    );
  };
}
