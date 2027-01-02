import glassManifest from '@monok-ui/liquid-glass/manifest.json';
import { glassComponents } from './liquid-glass.ts';

export interface GlassNote {
  title: string;
  html: string;
}

export interface GlassText {
  intro: string;
  notes: GlassNote[];
}

const mdxFiles = import.meta.glob<string>('../pages/market/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const glassSlugs = new Set(glassComponents.map((entry) => entry.slug));
const manifestSummaries = new Map(glassManifest.components.map((entry) => [entry.name, entry.ai.summary]));

const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Rewrites `/market/<slug>/` links to `/liquid-glass/<slug>/` when this style has the component. */
const rewriteHref = (href: string): string => {
  const match = /^\/market\/([\w-]+)\/(#.*)?$/.exec(href);
  if (!match) return href;
  const slug = match[1]!;
  const hash = match[2] ?? '';
  return glassSlugs.has(slug) ? `/liquid-glass/${slug}/${hash}` : href;
};

const inline = (source: string): string =>
  source
    .split(/(`[^`]+`)/)
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      }
      return part
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, href: string) => `<a href="${rewriteHref(href)}">${label}</a>`);
    })
    .join('');

const assertCleanHtml = (slug: string, html: string): void => {
  const leftover = html.match(/<[A-Z]\w*|@@F|\{'/);
  if (leftover) {
    throw new Error(`Leftover MDX markup "${leftover[0]}" in Liquid Glass text for "${slug}"`);
  }
};

/** Reads a glass-only Market MDX file without importing its layout wrapper. */
function readGlassMdx(slug: string): GlassText {
  const raw = mdxFiles[`../pages/market/${slug}.mdx`];
  if (!raw) throw new Error(`Missing Market MDX file for Liquid Glass component "${slug}"`);

  const body = raw
    .replace(/\r/g, '')
    .replace(/^---[\s\S]*?---\n/, '')
    .replace(/^import .*$/gm, '');

  const sections: Array<{ title: string; html: string }> = [{ title: '', html: '' }];

  for (const block of body.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean)) {
    const current = sections.at(-1)!;
    const heading = /^## (.+)/.exec(block);
    if (heading) {
      sections.push({ title: heading[1]!.trim(), html: '' });
      continue;
    }

    // Props are rendered from style-api.json, and live examples come from the generated runner.
    if (/^Props$/.test(current.title)) continue;
    if (/^<(Example|StyleProps|Props)\b/.test(block)) continue;

    if (/^- /.test(block)) {
      const items = block
        .split(/\n(?=- )/)
        .map((line) => `<li>${inline(line.slice(2).replace(/\n\s*/g, ' '))}</li>`)
        .join('');
      current.html += `<ul>${items}</ul>`;
    } else if (!/^</.test(block) || /^<(kbd|a|code)\b/.test(block)) {
      current.html += `<p>${inline(block.replace(/\n/g, ' '))}</p>`;
    } else {
      throw new Error(`Unhandled MDX block in "${slug}": ${block.slice(0, 80)}`);
    }
  }

  const [first, ...rest] = sections;
  const intro = first?.html ?? '';
  const notes = rest.filter((section) => section.title && !/^Props$/.test(section.title) && section.html);

  assertCleanHtml(slug, intro);
  for (const note of notes) {
    assertCleanHtml(slug, note.html);
  }

  return { intro, notes };
}

/**
 * Returns the prose and notes for a Liquid Glass component page.
 * Shared components use the Liquid Glass manifest summary because their Market MDX describes Cozy Island.
 */
export function getGlassText(slug: string, name: string, sharedWithIsland: boolean): GlassText {
  if (sharedWithIsland) {
    const summary = manifestSummaries.get(name);
    const intro = summary ? `<p>${inline(escapeHtml(summary))}</p>` : '';
    return { intro, notes: [] };
  }
  return readGlassMdx(slug);
}
