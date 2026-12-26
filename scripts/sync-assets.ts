import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsRepoRoot = path.resolve(__dirname, '..');
const monokUiRoot = path.resolve(process.env.MONOK_UI_DIR ?? path.resolve(docsRepoRoot, '..', 'monok-ui'));
const marketplaceDest = path.join(docsRepoRoot, 'docs', 'public', 'marketplace');
const themeTokensDest = path.join(docsRepoRoot, 'docs', '.vitepress', 'theme', 'tokens.generated.css');

function copyDir(src: string, dest: string): void {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source directory: ${src}`);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true, force: true });
}

function main(): void {
  if (!fs.existsSync(monokUiRoot)) {
    console.warn(`[sync-assets] MONOK_UI_DIR not found at ${monokUiRoot}; skipping marketplace sync.`);
    return;
  }

  fs.rmSync(marketplaceDest, { recursive: true, force: true });
  fs.mkdirSync(marketplaceDest, { recursive: true });

  copyDir(path.join(monokUiRoot, 'website'), path.join(marketplaceDest, 'website'));
  copyDir(path.join(monokUiRoot, 'registry'), path.join(marketplaceDest, 'registry'));
  copyDir(path.join(monokUiRoot, 'examples'), path.join(marketplaceDest, 'examples'));
  copyDir(path.join(monokUiRoot, 'design-explorations'), path.join(marketplaceDest, 'design-explorations'));

  for (const pack of ['sculpted-solid', 'editorial', 'liquid-glass']) {
    const packDist = path.join(monokUiRoot, 'design-packs', pack, 'dist');
    if (fs.existsSync(packDist)) {
      copyDir(packDist, path.join(marketplaceDest, 'design-packs', pack, 'dist'));
    }
  }

  // Also copy compiled packages/styles/dist so compiled-css-demo.html resolves ../packages/styles/dist/monok.css
  const stylesDist = path.join(monokUiRoot, 'packages', 'styles', 'dist');
  if (fs.existsSync(stylesDist)) {
    copyDir(stylesDist, path.join(marketplaceDest, 'packages', 'styles', 'dist'));
  }

  // Copy a clean index redirect inside marketplace/
  fs.writeFileSync(
    path.join(marketplaceDest, 'index.html'),
    `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=./website/"><title>Monok UI Marketplace</title><a href="./website/">Open Monok UI Marketplace</a>\n`,
    'utf8',
  );

  // Sync Sculpted Solid web tokens into the VitePress theme
  const tokensCss = path.join(monokUiRoot, 'design-packs', 'sculpted-solid', 'dist', 'tokens.web.css');
  if (fs.existsSync(tokensCss)) {
    fs.mkdirSync(path.dirname(themeTokensDest), { recursive: true });
    fs.copyFileSync(tokensCss, themeTokensDest);
    console.log(`[sync-assets] Synced tokens.web.css -> ${path.relative(docsRepoRoot, themeTokensDest)}`);
  }

  console.log(`[sync-assets] Synced marketplace assets from ${monokUiRoot} -> ${path.relative(docsRepoRoot, marketplaceDest)}`);
}

main();
