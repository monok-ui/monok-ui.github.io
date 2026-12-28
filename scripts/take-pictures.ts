/**
 * Takes the picture of each market component from the first example on its page.
 * Build and preview the site first, then run `pnpm run pictures`, or name single ones: `pnpm run pictures waveform`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { market } from '../src/lib/market.ts';

const names = process.argv.slice(2);
const chosen = names.length > 0 ? market.filter(({ slug }) => names.includes(slug)) : market;
if (chosen.length < names.length) throw new Error('Not every name is in src/lib/market.ts');
const output = path.resolve(import.meta.dirname, '../public/market/pictures');
fs.mkdirSync(output, { recursive: true });

const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
const queue = [...chosen];
const work = async () => {
  for (let entry = queue.shift(); entry; entry = queue.shift()) {
    const { slug, frame = 320 } = entry;
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await page.goto(`http://127.0.0.1:${process.env.PORT ?? 4322}/market/${slug}/`, { waitUntil: 'networkidle' });
    // The same area that the market page shows when the component runs in its card.
    await page.addStyleTag({ content: `.demo-stage { width: ${frame}px; height: ${frame * 0.75}px; min-height: 0 !important; padding: 24px !important; }` });
    const picture = await page.locator('.demo-stage').first().screenshot();
    await sharp(picture).resize(640, 480).webp({ quality: 80 }).toFile(path.join(output, `${slug}.webp`));
    await page.close();
  }
};
await Promise.all(Array.from({ length: 4 }, work));
await browser.close();
console.log(`Took ${chosen.length} pictures.`);
