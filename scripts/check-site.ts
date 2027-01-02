/** Checks what the type checker and the browser tests cannot: completeness, links and old URLs. */
import fs from 'node:fs';
import path from 'node:path';
import { redirects } from '../redirects.mjs';
import { designIds, type DesignStyle } from '../src/lib/designs.ts';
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

// 1. Every component has a live example, and what its pages need.
const examples = list('src/examples').map((file) => file.replaceAll('\\', '/')).filter((file) => /\.\w+$/.test(file));
const react = platforms.find(({ id }) => id === 'react')!;
/** The pictures of a component in each style: its card, the scene of its page, and both at night. */
const pictures: Record<DesignStyle['id'], (slug: string) => string[]> = {
  glass: (slug) => ['', '-dark', '-wide', '-wide-dark'].map((view) => `public/liquid-glass/${slug}${view}.jpg`),
  island: (slug) => ['', '-dark', '-stage', '-stage-dark'].map((view) => `public/cozy-island/${slug}${view}.webp`),
};
for (const { slug, name, styles, standalone } of components) {
  const needed = standalone ? platforms.map(({ file }) => file) : designIds.filter((id) => styles[id]).map((id) => fileIn(react, id));
  for (const file of needed) {
    const first = `${slug}/basic/${file}`;
    if (!examples.includes(first)) problems.push(`${name}: no ${first}`);
    else if (!new RegExp(`\\b${name}\\b`).test(read(`src/examples/${first}`))) problems.push(`${first} does not use the component`);
  }
  for (const file of examples.filter((it) => it.startsWith(`${slug}/`))) {
    if (!needed.includes(file.split('/').at(-1)!)) problems.push(`${file}: ${name} is not on this platform or in this style`);
  }
  for (const id of designIds.filter((it) => styles[it])) {
    for (const file of pictures[id](slug)) if (!fs.existsSync(path.join(root, file))) problems.push(`${name}: no picture ${file}`);
  }
  const text = standalone ? `src/pages/market/${slug}.mdx` : `src/texts/${slug}.md`;
  if (!fs.existsSync(path.join(root, text))) {
    problems.push(`${name}: no ${text}`);
    continue;
  }
  const words = read(text);
  if (!/^## (Keyboard|Accessibility)$/m.test(words)) problems.push(`${name}: no keyboard or accessibility notes`);
  if (standalone && !words.includes(`<Example of="${slug}/basic"`)) problems.push(`${name}: the page does not start with its basic example`);
  if (standalone && !/<Props of="/.test(words)) problems.push(`${name}: the page has no props table`);
}
for (const file of list('src/texts')) {
  if (!components.some(({ slug, standalone }) => !standalone && `${slug}.md` === file)) problems.push(`src/texts/${file}: no such component`);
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
  // The pages of a style take the basic example by themselves.
  if (!sources.includes(`of="${example}"`) && !components.some(({ slug, standalone }) => !standalone && example === `${slug}/basic`)) problems.push(`${example}: not used on any page`);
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
