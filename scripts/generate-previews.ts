/**
 * Writes one small page per market component, which the overview shows in a frame. A page imports only its
 * own example, so neither the overview nor the other previews grow with the number of components.
 */
import fs from 'node:fs';
import path from 'node:path';
import { collections, market } from '../src/lib/market.ts';

const output = path.resolve(import.meta.dirname, '../src/pages/market/preview');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const { slug, name, collection } of market) {
  if (!fs.existsSync(path.resolve(import.meta.dirname, `../src/market/${slug}.tsx`))) throw new Error(`${name} has no example src/market/${slug}.tsx`);
  const stage = collections.find(({ id }) => id === collection)?.stage ?? {};
  fs.writeFileSync(
    path.join(output, `${slug}.astro`),
    `---
import Preview from '../../../layouts/Preview.astro';
import Example from '../../../market/${slug}';
---

<Preview title="${name}" stage={${JSON.stringify(stage)}}><Example client:load /></Preview>
`
  );
}
console.log(`Wrote ${market.length} preview pages.`);
