/** Builds the header search list from page titles and second-level headings. */
import fs from 'node:fs';
import path from 'node:path';
import { market } from '../src/lib/market.ts';

const root = path.resolve(import.meta.dirname, '..');
const pages = path.join(root, 'src/pages');

export interface SearchEntry {
  value: string;
  label: string;
  description: string;
  page: boolean;
}

function slugify(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s/g, '-');
}

const entries: SearchEntry[] = [
  { value: '/market/', label: 'Market', description: 'Components in styles of their own.', page: true },
];
// The market has its own search, because this list is part of every page.
const inMarket = new Set(market.map(({ slug }) => `market/${slug}.mdx`));
for (const file of fs.readdirSync(pages, { recursive: true, encoding: 'utf8' }).sort()) {
  if (!file.endsWith('.mdx') || inMarket.has(file.replaceAll('\\', '/'))) continue;
  const text = fs.readFileSync(path.join(pages, file), 'utf8');
  const title = /^title: (.+)$/m.exec(text)?.[1];
  if (!title) throw new Error(`${file} has no title`);
  const description = /^description: (.+)$/m.exec(text)?.[1] ?? '';
  const url = `/${file.replaceAll('\\', '/').replace(/(index)?\.mdx$/, '')}`.replace(/\/?$/, '/');
  entries.push({ value: url, label: title, description, page: true });
  for (const [, heading] of text.replace(/```[\s\S]*?```/g, '').matchAll(/^## (.+)$/gm)) {
    const label = heading!.replace(/`/g, '');
    entries.push({ value: `${url}#${slugify(label)}`, label, description: title, page: false });
  }
}

const output = path.join(root, 'src/generated/search.json');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(entries, null, 2)}\n`);
console.log(`Indexed ${entries.length} search entries.`);
