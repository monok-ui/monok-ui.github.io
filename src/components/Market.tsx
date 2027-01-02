import { useDeferredValue, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import MiniSearch from 'minisearch';
import { designById, designs } from '../lib/designs';
import { platforms } from '../lib/platforms';
import { categories, components, type ComponentEntry } from '../lib/site';
import { chooseDesign, readDesign, readDesignOnServer, subscribeToDesign } from '../runtime/design';
import { Stage } from '../runtime/stage';
import GalleryPreview from './Gallery';

const facets = [
  {
    id: 'category',
    title: 'Category',
    options: Object.entries(categories).map(([id, name]) => ({ id, name })),
  },
  {
    id: 'design',
    title: 'Style',
    options: designs.map(({ id, name }) => ({ id, name })),
  },
  {
    id: 'platform',
    title: 'Platform',
    options: platforms.map(({ id, name }) => ({ id, name })),
  },
] as const;

type Facet = (typeof facets)[number]['id'];
type Chosen = Record<Facet | 'q', string>;

const nothing: Chosen = { q: '', category: '', design: '', platform: '' };

/** What an item can be found under. A platform counts for the chosen style, and a style for the chosen platform. */
const valuesOf = (item: ComponentEntry, facet: Facet, chosen: Chosen): string[] => {
  if (facet === 'category') return [item.category];
  if (facet === 'platform') return chosen.design ? (item.styles[designById(chosen.design).id] ?? []) : item.platforms;
  return Object.entries(item.styles).flatMap(([design, on]) => (!chosen.platform || on.includes(chosen.platform) ? [design] : []));
};

function MarketCard({ item }: { item: ComponentEntry }) {
  const design = useSyncExternalStore(subscribeToDesign, readDesign, readDesignOnServer);
  const href = `/market/${item.slug}/`;
  // A component that the chosen style does not have is shown in the one that has it.
  const look = item.standalone || item.styles[design] ? design : (designs.find(({ id }) => item.styles[id])?.id ?? design);
  const available = item.styles[look] ?? item.platforms;

  return (
    <article className="market-card">
      <div className={`demo-stage market-card-stage stage-${item.standalone ? 'plain' : look}`}>
        <Stage design={look}>
          <GalleryPreview slug={item.slug} design={look} />
        </Stage>
      </div>
      <h2>
        <a href={href}>{item.name}</a>
      </h2>
      <p>{(look === 'glass' && item.glassSummary) || item.summary}</p>
      {look !== design ? <p className="absent">Not in {designById(design).name}</p> : null}
      {platforms
        .filter((platform) => !available.includes(platform.id))
        .map((platform) => (
          <p key={platform.id} className="absent" data-only={platform.id}>
            Not in {platform.name}
          </p>
        ))}
    </article>
  );
}

/** Every component, to search and filter by category, style and platform. */
export default function Market() {
  const [chosen, setChosen] = useState<Chosen>(nothing);
  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const query = useDeferredValue(chosen.q.trim());

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const typed = searchRef.current?.value;
    const valid = (facet: Facet, value: string) =>
      facets.find((entry) => entry.id === facet)?.options.some((option) => option.id === value) ? value : '';
    setChosen({
      q: typed || (params.get('q') ?? ''),
      category: valid('category', params.get('category') ?? ''),
      design: valid('design', params.get('design') ?? ''),
      platform: valid('platform', params.get('platform') ?? ''),
    });
    const focusOnSlash = (event: KeyboardEvent) => {
      if (event.key !== '/' || (event.target as HTMLElement).closest('input, textarea, [contenteditable]')) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener('keydown', focusOnSlash);
    return () => document.removeEventListener('keydown', focusOnSlash);
  }, []);

  const bySlug = useMemo(() => new Map(components.map((item) => [item.slug, item])), []);

  const index = useMemo(() => {
    const search = new MiniSearch({
      idField: 'slug',
      fields: ['name', 'words', 'summary', 'category', 'styles'],
      searchOptions: {
        prefix: true,
        fuzzy: (term) => (term.length > 3 ? 0.2 : false),
        combineWith: 'AND',
        boost: { name: 4, words: 3, category: 2 },
      },
    });
    search.addAll(
      components.map((item) => ({
        slug: item.slug,
        name: item.name,
        words: item.name.replace(/([a-z])([A-Z])/g, '$1 $2'),
        summary: item.summary,
        category: categories[item.category],
        styles: designs.filter(({ id }) => item.styles[id]).map(({ name }) => name).join(' '),
      }))
    );
    return search;
  }, []);

  const found = useMemo(
    () => (query ? index.search(query).flatMap(({ id }) => bySlug.get(id as string) ?? []) : components),
    [index, query, bySlug]
  );

  const matches = (item: ComponentEntry, except?: Facet) =>
    facets.every(({ id }) => id === except || chosen[id] === '' || valuesOf(item, id, chosen).includes(chosen[id]));

  const shown = found.filter((item) => matches(item));
  const filtered = facets.some(({ id }) => chosen[id] !== '');
  const activeDesign = chosen.design ? designById(chosen.design) : undefined;

  const choose = (change: Partial<Chosen>) => {
    const next = { ...chosen, ...change };
    setChosen(next);
    if (change.design) {
      chooseDesign(change.design);
    }
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(next)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, '', url);
    const results = resultsRef.current;
    if (results && results.getBoundingClientRect().top < parseFloat(getComputedStyle(results).scrollMarginTop)) {
      results.scrollIntoView();
    }
  };

  return (
    <div className="market">
      <div className="market-search">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="9.5" cy="9.5" r="6" />
          <path d="m14 14 5 5" />
        </svg>
        <input
          ref={searchRef}
          type="search"
          aria-label="Search the market"
          placeholder={`Search ${components.length} components`}
          value={chosen.q}
          onChange={(event) => choose({ q: event.target.value })}
        />
      </div>

      <div className="market-body">
        <div className="market-facets" role="group" aria-label="Filters">
          {facets.map(({ id, title, options }) => {
            const counts = new Map<string, number>();
            for (const item of found) {
              if (!matches(item, id)) continue;
              for (const value of valuesOf(item, id, chosen)) counts.set(value, (counts.get(value) ?? 0) + 1);
            }
            const visibleOptions = options.filter((option) => counts.has(option.id) || chosen[id] === option.id);
            return (
              <div key={id} role="group" aria-labelledby={`facet-${id}`}>
                <h2 id={`facet-${id}`}>{title}</h2>
                <ul>
                  {visibleOptions.map((option) => (
                    <li key={option.id}>
                      <button
                        type="button"
                        aria-pressed={chosen[id] === option.id}
                        onClick={() => choose({ [id]: chosen[id] === option.id ? '' : option.id })}
                      >
                        {option.name} <span>{(counts.get(option.id) ?? 0).toLocaleString('en')}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="market-results" ref={resultsRef}>
          <div className="market-head">
            <h2>{activeDesign ? activeDesign.name : query ? 'Results' : 'All components'}</h2>
            <p role="status">{shown.length === 1 ? '1 component' : `${shown.length.toLocaleString('en')} components`}</p>
            {filtered || query ? (
              <button type="button" className="text-button" onClick={() => choose(nothing)}>
                Clear all
              </button>
            ) : null}
          </div>
          {activeDesign ? (
            <p className="market-about">
              {activeDesign.summary} Install <code>{activeDesign.package}</code>.{' '}
              <a href="/theming/">How styles work</a>
            </p>
          ) : null}
          {shown.length === 0 ? (
            <p className="market-about">
              Nothing matches. Try fewer words or filters, or{' '}
              <a href="https://github.com/monok-ui/monok-ui/issues/new/choose">suggest a component</a>.
            </p>
          ) : null}

          <div className="gallery">
            {shown.map((item) => (
              <MarketCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
