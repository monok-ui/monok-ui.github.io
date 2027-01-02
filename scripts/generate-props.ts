/**
 * Writes the cross-platform API tables of feature components that belong to no style to
 * `src/generated/api.json`, and the React API tables of every style to `src/generated/style-api.json`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { platforms } from '../src/lib/platforms.ts';
import { openSources, readApi, undocumented, type Api } from './lib/api.ts';
import { styleTargets } from './lib/styles.ts';
import { findTargets, isShared } from './lib/targets.ts';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'src/generated/api.json');
const all = platforms.map((platform) => platform.id);

const targets = findTargets((name) => {
  const rows: Record<string, string> = { Track: 'track-list' };
  const slug = name.replace(/Props$/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return (rows[name] === 'track-list' || name.startsWith('Track')) ? ['react', 'vue', 'angular', 'react-native'] : ['react', 'vue', 'angular', 'react-native'];
});
const ofStyles = styleTargets();
openSources([...targets, ...ofStyles.map(({ target }) => target)]);

const api: Record<string, Record<string, Api>> = {};
const missing: string[] = [];
let rows = 0;
for (const target of targets) {
  for (const platform of all) {
    const found = isShared(target.name) ? readApi(target, 'react') : readApi(target, platform);
    if (!found) continue;
    (api[target.name] ??= {})[platform] = found;
    for (const table of found.tables) {
      rows += table.rows.length;
      for (const row of table.rows) if (!row.description) missing.push(`${platform} ${found.name} ${table.title.toLowerCase()}: ${row.name}`);
    }
  }
}

const styleApi: Record<string, Record<string, Api[]>> = {};
for (const { design, slug, target } of ofStyles) {
  const found = readApi(target, 'react')!;
  if (found.tables.length === 0) continue;
  ((styleApi[design] ??= {})[slug] ??= []).push(found);
  for (const row of found.tables.flatMap((table) => table.rows)) {
    rows += 1;
    if (!row.description) missing.push(`${design} ${target.name}: ${row.name}`);
  }
}

const problems = [...new Set([...missing, ...undocumented])];
if (process.argv.includes('--report')) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} of ${rows} rows have no description.`);
  process.exit(0);
}
if (problems.length > 0) {
  console.error(`Missing doc comments in monok-ui:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(api, null, 2)}\n`);
fs.writeFileSync(path.join(path.dirname(output), 'style-api.json'), `${JSON.stringify(styleApi, null, 2)}\n`);
console.log(`Documented ${rows} rows of ${targets.length + ofStyles.length} types on ${all.length} platforms.`);
