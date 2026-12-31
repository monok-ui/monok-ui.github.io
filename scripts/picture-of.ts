import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import facts from '../src/generated/market.json' with { type: 'json' };

const root = path.resolve(import.meta.dirname, '..');

/** A checksum of everything that decides how the picture of a component looks: its example and its files. */
export function pictureOf(slug: string): string {
  const hash = crypto.createHash('sha256');
  const files = facts[slug as keyof typeof facts].files.map((file) => file.replace(/^src\//, 'src/market/'));
  for (const file of [`src/market/${slug}.tsx`, ...files]) hash.update(fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n'));
  return hash.digest('hex').slice(0, 16);
}
