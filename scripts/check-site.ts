/** Checks what the type checker and the browser tests cannot: completeness, links and old URLs. */
import fs from 'node:fs';
import path from 'node:path';
import { redirects } from '../redirects.mjs';
import { designIds } from '../src/lib/designs.ts';
import { fileIn, platforms } from '../src/lib/platforms.ts';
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

// 1. Every listed Market component has a page with a live example on each of its platforms, props and notes on use.
const examples = list('src/examples').map((file) => file.replaceAll('\\', '/')).filter((file) => /\.\w+$/.test(file));
const exists = (file: string) => examples.includes(file);
/** Examples a platform cannot show, and why. The page hides that part for it. */
const impossible: Record<string, string> = {
  'select/scroll react-native': 'the open list covers the screen, so nothing behind it scrolls',
  'sheet/sides react-native': 'a sheet always opens from the bottom',
  'tabs/vertical react-native': 'tabs are always in a row',
  'pagination/links react-native': 'there are no links',
  'forms/native react-native': 'there is no form element',
};
for (const { slug, name, platforms: everywhere, styles, standalone } of components) {
  const available = standalone ? everywhere : (styles.island ?? []);
  const page = read(`src/pages/market/${slug}.mdx`);
  if (!page.includes(`<Example of="${slug}/basic"`)) problems.push(`${name}: the page does not start with its basic example`);
  for (const file of [...(standalone ? ['react.tsx', 'vue.vue', 'angular.ts', 'react-native.tsx'] : []), ...designIds.filter((id) => styles[id]).map((id) => fileIn({ id: 'react', name: 'React', file: 'react.tsx', lang: 'tsx' }, id))]) {
    const first = `${slug}/basic/${file}`;
    if (!exists(first)) problems.push(`${name}: no ${first}`);
    else if (!new RegExp(`\\b${name === 'Toast' ? 'toast' : name}\\b`).test(read(`src/examples/${first}`))) problems.push(`${first} does not use the component`);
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
  if (!/<(Style)?Props of="/.test(page)) problems.push(`${name}: the page has no props table`);
  // A card, the scene it grows into, and both at night.
  for (const view of styles.glass ? ['', '-dark', '-wide', '-wide-dark'] : []) {
    if (!fs.existsSync(path.join(root, `public/liquid-glass/${slug}${view}.jpg`))) problems.push(`${name}: no picture public/liquid-glass/${slug}${view}.jpg`);
  }
  if (!/^## (Keyboard|Accessibility)$/m.test(page)) problems.push(`${name}: no keyboard or accessibility notes`);
}

// 2. Examples import only what readers can install, use no site styles, and each one is shown somewhere.
const sources = list('src/pages').filter((file) => file.endsWith('.mdx')).map((file) => read(`src/pages/${file}`)).join('\n');
const allowed: Record<string, RegExp> = {
  react: /^(react|react-hook-form|lucide-react(\/.+)?|@monok-ui\/(liquid-glass|cozy-island|adapters|glow-tile|player-card|track-list|waveform|core)(\/.+)?)$/,
  vue: /^(vue|vee-validate|@lucide\/vue|@monok-ui\/(adapters|glow-tile|player-card|track-list|waveform|core)(\/.+)?)$/,
  angular: /^(@angular\/(core|forms|common)|@lucide\/angular|@monok-ui\/(adapters|glow-tile|player-card|track-list|waveform|core)(\/.+)?)$/,
  'react-native': /^(react|react-native|react-hook-form|lucide-react-native(\/.+)?|@monok-ui\/(adapters|glow-tile|player-card|track-list|waveform|core)(\/.+)?)$/,
};
/** Angular leaves a tag it does not know empty, without an error, so compare with what the packages have. */
const angularTags = new Set(
  ['glow-tile', 'player-card', 'track-list', 'waveform'].flatMap((name) => {
    const folder = path.join(root, `node_modules/@monok-ui/${name}/dist/angular`);
    return fs.readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.js'))
      .flatMap((file) => [...fs.readFileSync(path.join(folder, file), 'utf8').matchAll(/selector: ["']([^"']+)["']/g)].map(([, selector]) => selector!));
  })
);
for (const file of examples) {
  const code = read(`src/examples/${file}`);
  const platform = platforms.find((it) => designIds.some((design) => file.endsWith(`/${fileIn(it, design)}`)));
  if (!platform) {
    problems.push(`${file}: belongs to no platform`);
    continue;
  }
  for (const [, from, alone] of code.matchAll(/\bfrom '([^']+)'|^\s*import '([^']+)'/gm)) {
    const name = (from ?? alone)!;
    if (!allowed[platform.id]!.test(name)) problems.push(`${file}: imports ${name}`);
  }
  if (platform.id === 'angular') {
    for (const [, tag] of code.matchAll(/<(mk-[a-z-]+)/g)) if (!angularTags.has(tag!)) problems.push(`${file}: no component is called <${tag}>`);
  }
  if (/className=|\bclass="/.test(code)) problems.push(`${file}: depends on a class name from this site`);
  const example = file.split('/').slice(0, 2).join('/');
  if (!sources.includes(`of="${example}"`)) problems.push(`${example}: not used on any page`);
}

// 3. CSS variables named on the site exist in the published stylesheets.
const stylesheets = [
  path.join(root, 'node_modules/@monok-ui/liquid-glass/dist/styles.css'),
  path.join(root, 'node_modules/@monok-ui/cozy-island/dist/styles.css'),
  path.join(root, 'node_modules/@monok-ui/glow-tile/dist/styles.css'),
  path.join(root, 'node_modules/@monok-ui/player-card/dist/styles.css'),
  path.join(root, 'node_modules/@monok-ui/track-list/dist/styles.css'),
  path.join(root, 'node_modules/@monok-ui/waveform/dist/styles.css'),
]
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');
const swatches = [...read('src/components/Swatches.astro').matchAll(/^ {2}\['([\w-]+)'/gm)].map(([, name]) => `--mk-island-${name}`);
const mentioned = [sources, ...list('src/snippets').map((file) => read(`src/snippets/${file}`))].join('\n').match(/--mk-[\w-]+/g) ?? [];
for (const token of new Set([...swatches, ...mentioned])) {
  if (!stylesheets.includes(`${token}:`) && !stylesheets.includes(`var(${token}`)) {
    problems.push(`${token} is not in a stylesheet`);
  }
}

// 4. Internal links and anchors resolve, and every page is in the navigation.
const pages = new Map<string, string>();
for (const file of fs.readdirSync(dist, { recursive: true, encoding: 'utf8' })) {
  const url = `/${file.replaceAll('\\', '/')}`;
  if (url.endsWith('/index.html')) pages.set(url.replace(/index\.html$/, ''), fs.readFileSync(path.join(dist, file), 'utf8'));
}
const isRedirect = (html: string) => /http-equiv="refresh"/i.test(html);
const real = [...pages].filter(([url, html]) => !isRedirect(html));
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
const navigation = new Set(sections.flatMap((section) => section.items.map((item) => item.href)));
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
