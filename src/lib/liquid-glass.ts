import type { CSSProperties } from 'react';
import { components } from './site.ts';

/** The pages of Liquid Glass, in the order of its overview. The picture of each is `public/liquid-glass/<slug>.jpg`. */
const order = [
  'button', 'slider', 'tab-bar', 'menu', 'dialog', 'sidebar', 'toolbar', 'switch', 'segmented-control', 'select', 'combobox', 'context-menu',
  'input', 'search-field', 'stepper', 'modal', 'sheet', 'scroll-area', 'checkbox', 'radio-group', 'progress', 'spinner', 'glass',
];

export const libraryHome = '/liquid-glass/';
export const libraryPage = (slug: string): string => `${libraryHome}${slug}/`;
export const install = 'pnpm add @monok-ui/liquid-glass';

export interface StageSize {
  /** Multiplier applied relative to a 560px-wide stage (1440px window). Avoid zoom when popups portal to `<body>`. */
  zoom?: number;
  /** CSS variable overrides for controls whose popup should keep matching them without CSS `zoom`. */
  vars?: Record<string, string>;
}

/** A field whose list opens at the end of `<body>`, where the sizes set here do not reach. */
const fieldVars: Record<string, string> = { '--mk-glass-control-size': '44px' };

const triggerVars: Record<string, string> = {
  '--mk-glass-control-size': '56px',
  '--mk-glass-control-font': '19px',
  '--mk-glass-control-pad': '24px',
};

/** Stage sizing per component so live examples match their card scale without breaking portaled popups. */
export const stageSizes: Record<string, StageSize> = {
  button: { zoom: 1.9 },
  slider: { zoom: 1.7 },
  'tab-bar': { zoom: 1.5 },
  menu: { zoom: 1.35 },
  dialog: { vars: triggerVars },
  sidebar: { zoom: 0.85 },
  toolbar: { zoom: 1.5 },
  switch: { zoom: 3.6 },
  'segmented-control': { zoom: 1.5 },
  select: { vars: triggerVars },
  combobox: { vars: fieldVars },
  'context-menu': {},
  input: { zoom: 1.55 },
  'search-field': { zoom: 1.5 },
  stepper: { zoom: 1.9 },
  modal: { vars: triggerVars },
  sheet: { vars: triggerVars },
  'scroll-area': { zoom: 1 },
  checkbox: { zoom: 1.5 },
  'radio-group': { zoom: 1.5 },
  progress: { zoom: 1.35 },
  spinner: { zoom: 1.7 },
  glass: { zoom: 1.15 },
};

export function stageStyleFor(slug: string): CSSProperties {
  const spec = stageSizes[slug] ?? {};
  const style: Record<string, string | number> = {};
  if (spec.zoom !== undefined) {
    style['--lg-stage-zoom'] = spec.zoom;
  }
  if (spec.vars) {
    Object.assign(style, spec.vars);
  }
  return style as CSSProperties;
}

/** A component that is not in the list above comes last. */
const place = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);

export const glassComponents = components
  .filter(({ styles }) => styles.glass)
  .map(({ slug, name, category, summary, summaries }) => ({ slug, name, category, summary: summaries?.glass ?? summary, href: libraryPage(slug) }))
  .sort((a, b) => place(a.slug) - place(b.slug));
