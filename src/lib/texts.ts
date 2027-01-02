import glassManifest from '@monok-ui/liquid-glass/manifest.json';
import { designs, type DesignStyle } from './designs.ts';
import { components } from './site.ts';

export interface Note {
  title: string;
  html: string;
}

export interface ComponentText {
  intro: string;
  notes: Note[];
}

/** What is written about each component: `src/texts/<slug>.md`. A link to another component is only its slug. */
const files = import.meta.glob<string>('../texts/*.md', { query: '?raw', import: 'default', eager: true });
const glassSummaries = new Map(glassManifest.components.map((entry) => [entry.name, entry.ai.summary]));

const escapeHtml = (value: string): string => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The page of a component in this style, or in the one that has it. */
function addressOf(target: string, style: DesignStyle['id']): string {
  if (/^(\/|https?:)/.test(target)) return target;
  const component = components.find(({ slug }) => slug === target);
  const home = designs.find(({ id }) => id === (component?.styles[style] ? style : designs.find((it) => component?.styles[it.id])?.id))?.home;
  if (!home) throw new Error(`A text links to "${target}", which no style has`);
  return `${home}${target}/`;
}

const inline = (source: string, style: DesignStyle['id']): string =>
  source
    .split(/(`[^`]+`)/)
    .map((part) =>
      /^`.+`$/.test(part)
        ? `<code>${escapeHtml(part.slice(1, -1))}</code>`
        : part
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, target: string) => `<a href="${addressOf(target, style)}">${label}</a>`)
    )
    .join('');

function read(slug: string, style: DesignStyle['id']): ComponentText {
  const raw = files[`../texts/${slug}.md`];
  if (!raw) throw new Error(`Missing src/texts/${slug}.md`);
  const sections: Note[] = [{ title: '', html: '' }];
  for (const block of raw.replace(/\r/g, '').split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean)) {
    const heading = /^## (.+)/.exec(block);
    if (heading) {
      sections.push({ title: heading[1]!.trim(), html: '' });
      continue;
    }
    sections.at(-1)!.html += /^- /.test(block)
      ? `<ul>${block.split(/\n(?=- )/).map((line) => `<li>${inline(line.slice(2).replace(/\n\s*/g, ' '), style)}</li>`).join('')}</ul>`
      : `<p>${inline(block.replace(/\n/g, ' '), style)}</p>`;
  }
  const [first, ...notes] = sections;
  return { intro: first!.html, notes: notes.filter(({ html }) => html) };
}

/**
 * The text of a component page. The components for AI chat work the same in both styles and share a text. Other components
 * that both styles have differ, and their text describes Cozy Island, so Liquid Glass shows the summary from its package.
 */
export function textOf(slug: string, style: DesignStyle['id']): ComponentText {
  const component = components.find((entry) => entry.slug === slug)!;
  if (style === 'glass' && component.styles.island && component.category !== 'chat') {
    return { intro: `<p>${inline(escapeHtml(glassSummaries.get(component.name) ?? ''), style)}</p>`, notes: [] };
  }
  return read(slug, style);
}
