/**
 * Takes the picture of each market component from its preview, so that it matches what runs over it.
 * Build and preview the site first, then run `pnpm run pictures`, or name single ones: `pnpm run pictures waveform`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { market } from '../src/lib/market.ts';
import { pictureOf } from './picture-of.ts';

const names = process.argv.slice(2);
const chosen = names.length > 0 ? market.filter(({ slug }) => names.includes(slug)) : market;
if (chosen.length < names.length) throw new Error('Not every name is in src/lib/market.ts');
const output = path.resolve(import.meta.dirname, '../public/market/pictures');
fs.mkdirSync(output, { recursive: true });
/** What each picture shows, so that `pnpm run check` can tell when one is out of date. */
const record = path.join(output, 'taken.json');
const taken: Record<string, string> = fs.existsSync(record) ? JSON.parse(fs.readFileSync(record, 'utf8')) : {};

const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
const queue = [...chosen];
const work = async () => {
  for (let entry = queue.shift(); entry; entry = queue.shift()) {
    const { slug, frame = 320 } = entry;
    const page = await browser.newPage({ viewport: { width: frame, height: frame * 0.75 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await page.goto(`http://127.0.0.1:${process.env.PORT ?? 4322}/market/preview/${slug}/`, { waitUntil: 'networkidle' });
    const picture = await page.screenshot();
    await sharp(picture).resize(640, 480).webp({ quality: 80 }).toFile(path.join(output, `${slug}.webp`));
    taken[slug] = pictureOf(slug);
    await page.close();
  }
};
await Promise.all(Array.from({ length: 4 }, work));
await browser.close();
fs.writeFileSync(record, `${JSON.stringify(Object.fromEntries(Object.entries(taken).sort()), null, 2)}\n`);
console.log(`Took ${chosen.length} pictures.`);
