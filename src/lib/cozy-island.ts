import { designById } from './designs.ts';
import { categories, components, type ComponentCategory } from './site.ts';

/** The order of the overview. What is not named here comes last. The pictures of each are in `public/cozy-island`. */
const order = [
  'button', 'switch', 'rate', 'composer', 'checkbox', 'time', 'select', 'tool-call', 'tabs', 'calendar', 'progress', 'upload',
  'conversation', 'card', 'carousel', 'input', 'notification', 'modal', 'typewriter', 'badge', 'loading', 'markdown', 'radio', 'countdown',
  'title', 'form', 'skeleton', 'reasoning', 'tag', 'image', 'tooltip', 'drawer', 'table', 'suggestions', 'date-picker', 'avatar',
  'message', 'divider', 'collapse', 'count-up', 'cursor', 'sources', 'pagination', 'time-picker', 'background', 'code-block', 'uptime-bar', 'message-actions',
  'scrollbar', 'footer', 'no-data', 'back-top',
];

const { home, package: name } = designById('island');
export const islandHome = home;
export const install = `pnpm add ${name}`;

const place = (slug: string) => (order.includes(slug) ? order.indexOf(slug) : order.length);

export const islandComponents = components
  .filter(({ styles }) => styles.island)
  .map(({ slug, name: title, category, summary, summaries }) => ({ slug, name: title, category, summary: summaries?.island ?? summary, href: `${home}${slug}/` }))
  .sort((a, b) => place(a.slug) - place(b.slug));

export const islandGroups = (Object.keys(categories) as ComponentCategory[])
  .map((id) => ({ id, title: categories[id], items: islandComponents.filter(({ category }) => category === id).sort((a, b) => a.name.localeCompare(b.name)) }))
  .filter(({ items }) => items.length > 0);

/** Examples with a surface of their own. All others are laid on paper, because plain text would be lost on a scene. */
const bare = new Set([
  'badge', 'button', 'card', 'carousel', 'code-block', 'collapse', 'composer', 'count-up', 'countdown', 'drawer', 'image', 'loading', 'modal', 'no-data',
  'notification', 'table', 'tabs', 'title', 'tool-call', 'tooltip',
]);
export const onPaper = (slug: string): boolean => !bare.has(slug);
