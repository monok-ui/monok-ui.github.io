/** Checks what the type checker and the browser tests cannot: completeness, links and old URLs. */
import fs from 'node:fs';
import path from 'node:path';
import { redirects } from '../redirects.mjs';
import { platforms } from '../src/lib/platforms.ts';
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

// 1. Every listed component has a page with a live example on each of its platforms, props and notes on use.
const examples = list('src/examples').map((file) => file.replaceAll('\\', '/')).filter((file) => /\.\w+$/.test(file));
const exists = (file: string) => examples.includes(file);
/** Examples a platform cannot show, and why. The page hides that part for it. */
const impossible: Record<string, string> = {
  'select/scroll react-native': 'the open list covers the screen, so nothing behind it scrolls',
  'select/scroll uni-app': 'the list opens as a sheet, so nothing behind it scrolls',
  'sheet/sides react-native': 'a sheet always opens from the bottom',
  'sheet/sides uni-app': 'a sheet always opens from the bottom',
  'tabs/vertical react-native': 'tabs are always in a row',
  'tabs/vertical uni-app': 'tabs are always in a row',
  'pagination/links react-native': 'there are no links',
  'pagination/links uni-app': 'there are no links',
  'combobox/remote uni-app': 'the component keeps the typed text to itself',
  'forms/native react-native': 'there is no form element',
  'forms/native wc': 'the page explains it in words',
  'forms/hook wc': 'the elements do not take part in forms',
  'languages/picker wc': 'the elements have no text',
  'languages/messages wc': 'the elements have no text',
};
for (const { slug, name, platforms: available } of components) {
  const page = read(`src/pages/components/${slug}.mdx`);
  if (!page.includes(`<Example of="${slug}/basic"`)) problems.push(`${name}: the page does not start with its basic example`);
  else if (!new RegExp(`\\b${name === 'Toast' ? 'toast' : name}\\b`).test(read(`src/examples/${slug}/basic/react.tsx`))) {
    problems.push(`${name}: the first example does not use the component`);
  }
  for (const example of new Set(examples.filter((file) => file.startsWith(`${slug}/`)).map((file) => file.split('/')[1]!))) {
    for (const { id, file } of platforms) {
      const has = exists(`${slug}/${example}/${file}`);
      const reason = impossible[`${slug}/${example} ${id}`];
      if (available.includes(id) && !has && !reason) problems.push(`${slug}/${example}: no ${id} example`);
      if (has && reason) problems.push(`${slug}/${example}: has a ${id} example, so take it off the list of impossible ones`);
      if (!available.includes(id) && has) problems.push(`${slug}/${example}: has a ${id} example, but ${name} is not on ${id}`);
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

// 2. Examples import only what readers can install, use no site styles, and each one is shown somewhere.
const sources = list('src/pages').filter((file) => file.endsWith('.mdx')).map((file) => read(`src/pages/${file}`)).join('\n');
const allowed: Record<string, RegExp> = {
  react: /^(react|react-hook-form|@monok-ui\/(react|core)(\/.+)?)$/,
  vue: /^(vue|vee-validate|@monok-ui\/(vue|core)(\/.+)?)$/,
  angular: /^(@angular\/(core|forms|common)|@monok-ui\/(angular|core)(\/.+)?)$/,
  'react-native': /^(react|react-native|react-hook-form|@monok-ui\/(react-native|core)(\/.+)?)$/,
  'uni-app': /^(vue|@dcloudio\/uni-app|@monok-ui\/(mp|core)(\/.+)?)$/,
  wc: /^@monok-ui\/(wc|core)(\/.+)?$/,
};
for (const file of examples) {
  const code = read(`src/examples/${file}`);
  const platform = platforms.find((it) => file.endsWith(`/${it.file}`));
  if (!platform) {
    problems.push(`${file}: belongs to no platform`);
    continue;
  }
  for (const [, from, alone] of code.matchAll(/\bfrom '([^']+)'|^\s*import '([^']+)'/gm)) {
    const name = (from ?? alone)!;
    if (!allowed[platform.id]!.test(name)) problems.push(`${file}: imports ${name}`);
  }
  if (/className=|\bclass="/.test(code)) problems.push(`${file}: depends on a class name from this site`);
  const example = file.split('/').slice(0, 2).join('/');
  if (!sources.includes(`of="${example}"`)) problems.push(`${example}: not used on any page`);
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
// The uni-app examples and market previews are shown in frames, not visited as site pages.
const real = [...pages].filter(([url, html]) => !isRedirect(html) && url !== '/uni-app/' && !url.startsWith('/market/preview/'));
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
  if (!pages.has(to.replace(/\?.*$/, ''))) problems.push(`${from} redirects to missing ${to}`);
}

if (problems.length > 0) {
  console.error(`${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Checked ${components.length} components, ${real.length} pages, ${links} links and ${Object.keys(redirects).length} redirects.`);
