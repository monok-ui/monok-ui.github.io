/** Checks what the type checker and the browser tests cannot: completeness, links and old URLs. */
import fs from 'node:fs';
import path from 'node:path';
import { redirects } from '../redirects.mjs';
import { platforms, withoutHtml } from '../src/lib/platforms.ts';
import { market } from '../src/lib/market.ts';
import { pictureOf } from './picture-of.ts';
import { components, sections } from '../src/lib/site.ts';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const problems: string[] = [];
const read = (file: string) => fs.readFileSync(path.join(root, file), 'utf8');
const list = (dir: string) => fs.readdirSync(path.join(root, dir), { recursive: true, encoding: 'utf8' });

if (!fs.existsSync(dist)) {
  console.error('No dist folder. Run `pnpm run build` first.');
  process.exit(1);
}

// 1. Every listed component has a page with a live demo, props and accessibility or keyboard notes.
for (const { slug, name, platforms: available } of components) {
  const page = read(`src/pages/components/${slug}.mdx`);
  const demo = /<PlatformDemo component="[\w-]+" file="([\w-]+)">/.exec(page)?.[1];
  if (!demo) problems.push(`${name}: the page has no live demo`);
  else if (!new RegExp(`\\b${name === 'Toast' ? 'toast' : name}\\b`).test(read(`src/demos/${demo}.tsx`))) {
    problems.push(`${name}: the first demo does not use the component`);
  }
  for (const platform of platforms) {
    if (!platform.file || (available && !available.includes(platform.id)) || (platform.id === 'wc' && withoutHtml.includes(slug))) continue;
    if (!fs.existsSync(path.join(root, 'src/examples', slug, platform.file))) {
      problems.push(`${name}: no ${platform.name} example`);
    }
  }
  if (!/<Props of="/.test(page)) problems.push(`${name}: the page has no props table`);
  if (!/^## (Keyboard|Accessibility)$/m.test(page)) problems.push(`${name}: no keyboard or accessibility notes`);
}

const pictures: Record<string, string> = JSON.parse(read('public/market/pictures/taken.json'));
for (const { slug, name } of market) {
  const page = read(`src/pages/market/${slug}.mdx`);
  for (const part of ['MarketDemo file', 'MarketFacts slug', 'MarketFit slug', 'MarketInstall slug']) {
    if (!page.includes(`<${part}="${slug}"`)) problems.push(`${name}: the page has no ${part.split(' ')[0]}`);
  }
  if (!/<Props of="/.test(page)) problems.push(`${name}: the page has no props table`);
  if (!/^## (Keyboard|Accessibility)$/m.test(page)) problems.push(`${name}: no keyboard or accessibility notes`);
  if (!fs.existsSync(path.join(root, `public/market/pictures/${slug}.webp`))) problems.push(`${name}: no picture. Run \`pnpm run pictures ${slug}\``);
  else if (pictures[slug] !== pictureOf(slug)) problems.push(`${name}: the picture is out of date. Run \`pnpm run pictures ${slug}\``);
}

// 2. Demos import only the public package, use no site styles, and each one is shown somewhere.
const sources = list('src/pages').filter((file) => file.endsWith('.mdx')).map((file) => read(`src/pages/${file}`)).join('\n');
for (const file of list('src/demos')) {
  const code = read(`src/demos/${file}`);
  for (const [, from] of code.matchAll(/from '([^']+)'/g)) {
    if (!/^(react|react-hook-form|@monok-ui\/(react|core)(\/.+)?)$/.test(from!)) problems.push(`${file}: imports ${from}`);
  }
  if (/className=/.test(code)) problems.push(`${file}: depends on a class name from this site`);
  if (!sources.includes(`file="${file.replace('.tsx', '')}"`)) problems.push(`${file}: not used on any page`);
}

// 3. CSS variables named on the site exist in the published stylesheet.
const stylesheet = fs.readFileSync(path.join(root, 'node_modules/@monok-ui/react/dist/styles.css'), 'utf8');
const marketStyles = list('src/market/components').filter((file) => file.endsWith('.css')).map((file) => read(`src/market/components/${file}`)).join('\n');
const swatches = [...read('src/components/Swatches.astro').matchAll(/^ {2}\['([\w-]+)'/gm)].map(([, name]) => `--mk-solid-${name}`);
const mentioned = [sources, ...list('src/snippets').map((file) => read(`src/snippets/${file}`))].join('\n').match(/--mk-[\w-]+/g) ?? [];
for (const token of new Set([...swatches, ...mentioned])) {
  if (!stylesheet.includes(`${token}:`) && !marketStyles.includes(token)) problems.push(`${token} is not in a stylesheet`);
}

// 4. Internal links and anchors resolve, and every page is in the navigation.
const pages = new Map<string, string>();
for (const file of fs.readdirSync(dist, { recursive: true, encoding: 'utf8' })) {
  const url = `/${file.replaceAll('\\', '/')}`;
  if (url.endsWith('/index.html')) pages.set(url.replace(/index\.html$/, ''), fs.readFileSync(path.join(dist, file), 'utf8'));
}
const isRedirect = (html: string) => /http-equiv="refresh"/i.test(html);
// Previews are shown in a frame and have no links to follow.
const real = [...pages].filter(([url, html]) => !isRedirect(html) && !url.startsWith('/market/preview/'));
let links = 0;
for (const [url, html] of real) {
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href!)) continue;
    links += 1;
    const target = new URL(href!.replaceAll('&amp;', '&'), `https://site.test${url}`);
    const html2 = pages.get(target.pathname);
    if (!html2 && path.extname(target.pathname) && fs.existsSync(path.join(dist, target.pathname))) continue;
    if (!html2) problems.push(`${url} links to missing ${href}`);
    else if (isRedirect(html2)) problems.push(`${url} links to ${href}, which redirects`);
    else if (target.hash && !html2.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`)) {
      problems.push(`${url} links to missing anchor ${href}`);
    }
  }
}
const navigation = new Set([...sections.flatMap((section) => section.items.map((item) => item.href)), ...market.map(({ slug }) => `/market/${slug}/`)]);
for (const [url] of real) if (url !== '/' && !navigation.has(url)) problems.push(`${url} is not in the navigation`);

// 5. Every URL the old site published still leads somewhere.
for (const [from, to] of Object.entries(redirects)) {
  const html = pages.get(`${from}/`);
  if (!html || !isRedirect(html)) problems.push(`${from} has no redirect page`);
  if (!pages.has(to)) problems.push(`${from} redirects to missing ${to}`);
}

if (problems.length > 0) {
  console.error(`${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Checked ${components.length} components, ${real.length} pages, ${links} links and ${Object.keys(redirects).length} redirects.`);
