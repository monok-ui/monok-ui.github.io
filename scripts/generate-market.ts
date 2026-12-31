/**
 * Copies the source of every market component into this site, as `monok add` does in an app, so the
 * pages run and show exactly what a reader gets. Also collects the facts each page shows.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { market } from '../src/lib/market.ts';

interface Manifest {
  id: string;
  name: string;
  version: string;
  license: string;
  ai: { useWhen: string[]; avoidWhen: string[] };
  implementations: Array<{
    target: { framework: string };
    maturity: string;
    files?: Array<{ source: string; target: string; sha256?: string }>;
    peerDependencies?: Record<string, string>;
    dependencies?: Record<string, string>;
  }>;
}

export interface MarketFacts {
  version: string;
  license: string;
  maturity: string;
  /** Ids from src/lib/platforms.ts. */
  platforms: string[];
  /** Packages the app needs. */
  needs: string[];
  /** Where the files go in an app. */
  files: string[];
  useWhen: string[];
  avoidWhen: string[];
}

const root = path.resolve(import.meta.dirname, '..');
const registry = path.resolve(root, '../monok-ui/registry');
/** Stands for the `src` folder of an app. Only its `components` folder is generated. */
const app = path.join(root, 'src/market');
fs.rmSync(path.join(app, 'components'), { recursive: true, force: true });
/** The same files for readers. `.txt` makes every server send them as text. */
const published = path.join(root, 'public/market/source');
fs.rmSync(published, { recursive: true, force: true });

const facts: Record<string, MarketFacts> = {};
for (const { slug, name } of market) {
  const file = path.join(registry, 'manifests', `${slug}.manifest.json`);
  if (!fs.existsSync(file)) throw new Error(`The registry has no ${slug}. Update monok-ui next to this repository.`);
  const manifest = JSON.parse(fs.readFileSync(file, 'utf8')) as Manifest;
  if (manifest.name !== name) throw new Error(`${slug} is called ${manifest.name} in the registry, not ${name}`);
  const react = manifest.implementations.find((implementation) => implementation.target.framework === 'react');
  if (!react?.files) throw new Error(`${name} has no React source to show`);
  for (const { source, target, sha256 } of react.files) {
    const contents = fs.readFileSync(path.join(registry, source));
    if (crypto.createHash('sha256').update(contents).digest('hex') !== sha256) throw new Error(`${source} does not match its checksum`);
    // The same rule as in the CLI: no way out of the folder.
    if (!/^src\/components\/(?:[\w-][\w.-]*\/)*[\w-][\w.-]*$/.test(target)) throw new Error(`${target} is not a plain path in src/components`);
    for (const copy of [path.join(app, target.slice('src/'.length)), path.join(published, `${target.slice('src/components/'.length)}.txt`)]) {
      fs.mkdirSync(path.dirname(copy), { recursive: true });
      fs.writeFileSync(copy, contents);
    }
  }
  facts[slug] = {
    version: manifest.version,
    license: manifest.license,
    maturity: react.maturity,
    platforms: [...new Set(manifest.implementations.map((implementation) => implementation.target.framework))],
    needs: Object.keys({ ...react.peerDependencies, ...react.dependencies }),
    files: react.files.map(({ target }) => target),
    useWhen: manifest.ai.useWhen,
    avoidWhen: manifest.ai.avoidWhen,
  };
}

const output = path.join(root, 'src/generated/market.json');
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(facts, null, 2)}\n`);
console.log(`Copied ${market.length} market components.`);
