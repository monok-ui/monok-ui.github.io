/**
 * Bundles what the plain HTML examples import into `public/elements`, so they run in the browser
 * exactly as written. An import map in each page points the package names there.
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { htmlComponents } from '../src/lib/platforms.ts';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'public/elements');
/** The file a package offers under a name such as `@monok-ui/wc/button/register`. */
function entry(name: string, subpath: string): string {
  const folder = fs.realpathSync(path.join(root, 'node_modules', name));
  const { exports } = JSON.parse(fs.readFileSync(path.join(folder, 'package.json'), 'utf8')) as {
    exports: Record<string, string | { import: string }>;
  };
  const offered = exports[subpath];
  const found = typeof offered === 'string' ? offered : offered?.import;
  if (!found) throw new Error(`${name} has no ${subpath}`);
  return path.join(folder, found);
}

// Vite comes with Astro, so the version is the one that builds the site.
const fromAstro = createRequire(fs.realpathSync(path.join(root, 'node_modules/astro/package.json')));
const vite = path.dirname(fromAstro.resolve('vite/package.json'));
const { build } = (await import(pathToFileURL(path.join(vite, 'dist/node/index.js')).href)) as typeof import('vite');

await build({
  configFile: false,
  root,
  publicDir: false,
  logLevel: 'warn',
  build: {
    outDir: output,
    emptyOutDir: true,
    lib: {
      entry: {
        kernel: entry('@monok-ui/core', './kernel'),
        ...Object.fromEntries(htmlComponents.map((name) => [name, entry('@monok-ui/wc', `./${name}/register`)])),
      },
      formats: ['es'],
      fileName: (_format, name) => `${name}.js`,
    },
  },
});
fs.copyFileSync(entry('@monok-ui/wc', './styles.css'), path.join(output, 'styles.css'));
fs.copyFileSync(entry('@monok-ui/design-liquid-glass', './core.css'), path.join(output, 'glass.css'));
fs.copyFileSync(entry('@monok-ui/design-nocturne', './index.css'), path.join(output, 'nocturne.css'));
fs.writeFileSync(
  path.join(output, 'frame.css'),
  `body {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  margin: 0;
  padding: 24px;
  background: var(--mk-solid-canvas);
  color: var(--mk-solid-fg-primary);
  font: 15px/1.5 system-ui, sans-serif;
}

[data-mk-design="glass"] body {
  background: linear-gradient(135deg, #e7edf8 0%, #f1eef9 50%, #e6f2f5 100%);
  color: var(--mk-glass-fg-primary);
}

[data-mk-design="glass"][data-mk-mode="dark"] body {
  background: linear-gradient(135deg, #131826 0%, #1d182b 50%, #112029 100%);
  color: var(--mk-glass-fg-primary);
}

[data-mk-design="nocturne"] body {
  background: var(--mk-nocturne-canvas);
  color: var(--mk-nocturne-fg-primary);
}
`
);
console.log(`Bundled ${htmlComponents.length} elements for the HTML examples.`);
