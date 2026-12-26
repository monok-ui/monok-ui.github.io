import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

interface RedirectConfig {
  pages: Record<string, string>;
  anchors: Record<string, string>;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const redirectsPath = path.join(rootDir, 'redirects.json');
const distDir = path.join(rootDir, 'docs', '.vitepress', 'dist');

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

function main(): void {
  if (!fs.existsSync(distDir)) {
    throw new Error(`Build output missing at ${distDir}. Run vitepress build first.`);
  }

  const config: RedirectConfig = JSON.parse(fs.readFileSync(redirectsPath, 'utf8'));
  const entries = Object.entries(config.pages ?? {});
  for (const [fromPath, toPath] of entries) {
    const cleanFrom = fromPath.replace(/^\/+/, '').replace(/\/+$/, '');
    const outFile = cleanFrom ? path.join(distDir, cleanFrom, 'index.html') : path.join(distDir, 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    const safeTarget = escapeHtml(toPath);
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0; url=${safeTarget}" />
  <link rel="canonical" href="${safeTarget}" />
  <title>Redirecting…</title>
  <script>location.replace(${JSON.stringify(toPath)} + location.hash);</script>
</head>
<body>
  <p>Redirecting to <a href="${safeTarget}">${safeTarget}</a>…</p>
</body>
</html>
`;
    fs.writeFileSync(outFile, html, 'utf8');
  }

  // Write client-side fragment alias map (servers cannot redirect #fragments)
  const aliasFile = path.join(distDir, 'redirect-aliases.json');
  fs.writeFileSync(aliasFile, JSON.stringify(config.anchors ?? {}, null, 2) + '\n', 'utf8');

  // Ensure GitHub Pages does not run Jekyll (which skips _assets/ and dotfiles)
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

  console.log(`[generate-redirects] Emitted ${entries.length} page redirect(s), ${Object.keys(config.anchors ?? {}).length} anchor alias(es), and .nojekyll.`);
}

main();
