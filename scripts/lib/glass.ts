/** The tables of Liquid Glass. Its files and types follow one scheme, so only the components are listed, in `site.ts`. */
import fs from 'node:fs';
import path from 'node:path';
import { components } from '../../src/lib/site.ts';
import type { Target } from './api.ts';

const folder = path.resolve(import.meta.dirname, '../../../monok-ui/styles/liquid-glass/src/react');

export function glassTargets(): Array<{ slug: string; target: Target }> {
  return components
    .filter((component) => component.styles.glass)
    .flatMap(({ slug }) => {
      const file = path.join(folder, `${slug}.tsx`);
      const names = [...fs.readFileSync(file, 'utf8').matchAll(/^export (?:interface|type) (\w+(?:Props|Item))\b/gm)].map(([, name]) => name!);
      const ordered = [...names.filter((name) => name.endsWith('Props')), ...names.filter((name) => !name.endsWith('Props'))];
      const targets = ordered.map((name): Target => ({ name, react: { file, component: name.endsWith('Props') ? name.replace(/Props$/, '') : undefined } }));
      // Both menus list the same items.
      if (slug === 'menu' || slug === 'context-menu') targets.push({ name: 'MenuItem', react: { file: path.join(folder, 'internal/menu-rows.tsx') } });
      return targets.map((target) => ({ slug, target }));
    });
}
