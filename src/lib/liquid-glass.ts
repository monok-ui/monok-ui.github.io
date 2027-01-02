import { components } from './site.ts';

/** The pages of Liquid Glass, in the order of its overview. The picture of each is `public/liquid-glass/<slug>.jpg`. */
const order = [
  'button', 'slider', 'tab-bar', 'menu', 'dialog', 'sidebar', 'toolbar', 'switch', 'segmented-control', 'select', 'combobox', 'context-menu',
  'input', 'search-field', 'stepper', 'modal', 'sheet', 'scroll-area', 'checkbox', 'radio-group', 'progress', 'spinner', 'glass',
];

export const libraryHome = '/liquid-glass/';
export const libraryPage = (slug: string): string => `${libraryHome}${slug}/`;
export const inLibrary = (pathname: string): boolean => pathname.startsWith(libraryHome);
export const install = 'pnpm add @monok-ui/liquid-glass';

/** A component that is not in the list above comes last. */
const place = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);

export const glassComponents = components
  .filter(({ styles }) => styles.glass)
  .map(({ slug, name, category, summary, summaries }) => ({ slug, name, category, summary: summaries?.glass ?? summary, href: libraryPage(slug) }))
  .sort((a, b) => place(a.slug) - place(b.slug));
