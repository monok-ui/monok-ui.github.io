import { useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import MiniSearch from 'minisearch';
import type { MarketItem, MarketList } from '../lib/market-list';

const facets = [
  { id: 'purpose', title: 'Purpose', list: 'purposes' },
  { id: 'collection', title: 'Collection', list: 'collections' },
  { id: 'platform', title: 'Platform', list: 'platforms' },
] as const;

type Facet = (typeof facets)[number]['id'];
type Chosen = Record<Facet | 'q', string>;

const nothing: Chosen = { q: '', purpose: '', collection: '', platform: '' };
/** Cards added at a time, and how many appear without asking. */
const batch = 60;
const automatic = 240;

const has = (item: MarketItem, facet: Facet, value: string) =>
  facet === 'platform' ? item.platforms.includes(value) : item[facet] === value;

/** The picture of a component. Under a resting mouse it becomes the running component, in a frame of its own. */
function Card({ item, live, onLive }: { item: MarketItem; live: boolean; onLive: (slug: string) => void }) {
  const [scale, setScale] = useState(1);
  const [ready, setReady] = useState(false);
  const timer = useRef(0);
  const href = `/market/${item.slug}/`;

  useEffect(() => {
    if (!live) setReady(false);
  }, [live]);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      timer.current = 0;
    },
    []
  );

  return (
    <article className="market-card">
      <div
        className="market-picture"
        // Not `onPointerEnter`: the mouse may already be here when this script gets ready.
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse' || live || timer.current) return;
          setScale(event.currentTarget.clientWidth / item.frame);
          timer.current = window.setTimeout(() => {
            timer.current = 0;
            onLive(item.slug);
          }, 150);
        }}
        onPointerLeave={() => {
          clearTimeout(timer.current);
          timer.current = 0;
        }}
      >
        <a href={href} tabIndex={-1} aria-hidden="true">
          <img src={`/market/pictures/${item.slug}.webp`} alt="" width="640" height="480" loading="lazy" decoding="async" />
        </a>
        {live ? (
          // For the mouse only. Keyboard and screen readers get the same example on the page of the component.
          <iframe
            src={`/market/preview/${item.slug}/`}
            title={`${item.name} preview`}
            tabIndex={-1}
            aria-hidden="true"
            data-ready={ready ? '' : undefined}
            onLoad={() => setReady(true)}
            style={{ width: item.frame, height: item.frame * 0.75, scale: String(scale) }}
          />
        ) : null}
      </div>
      <h3>
        <a href={href}>{item.name}</a>
      </h3>
      <p>{item.summary}</p>
    </article>
  );
}

const isList = (value: unknown): value is MarketList =>
  typeof value === 'object' && value !== null && Array.isArray((value as MarketList).items) && Array.isArray((value as MarketList).collections);

/** Where the reader was, for when they come back from the page of a component. */
interface Place {
  limit: number;
  scroll: number;
}

/** The market. `first` is in the page itself, and the whole list follows as a file. */
export default function Market({ first }: { first: MarketList }) {
  const [list, setList] = useState(first);
  /** `first` alone must never look like everything there is. */
  const [state, setState] = useState<'loading' | 'complete' | 'failed'>('loading');
  const complete = state === 'complete';
  const [live, setLive] = useState<string | null>(null);
  const place = useRef<Place | null>(null);
  const [chosen, setChosen] = useState(nothing);
  const [limit, setLimit] = useState(batch);
  const [everyCollection, setEveryCollection] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const query = useDeferredValue(chosen.q.trim());

  const load = useCallback(async () => {
    setState('loading');
    try {
      const response = await fetch('/market/list.json');
      const all: unknown = response.ok ? await response.json() : null;
      if (!isList(all)) throw new Error('No list');
      // A filter in a shared link may be gone by now.
      setChosen((now) => {
        const next = { ...now };
        for (const { id, list: name } of facets) if (next[id] && !all[name].some((option) => option.id === next[id])) next[id] = '';
        return next;
      });
      setList(all);
      setState('complete');
    } catch {
      setState('failed');
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    // Someone may have typed before this script was ready.
    const typed = searchRef.current?.value;
    setChosen({ q: typed || (params.get('q') ?? ''), purpose: params.get('purpose') ?? '', collection: params.get('collection') ?? '', platform: params.get('platform') ?? '' });
    place.current = (history.state as { market?: Place } | null)?.market ?? null;
    if (place.current) setLimit(place.current.limit);
    void load();
    const focusOnSlash = (event: KeyboardEvent) => {
      if (event.key !== '/' || (event.target as HTMLElement).closest('input, textarea, [contenteditable]')) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener('keydown', focusOnSlash);
    return () => document.removeEventListener('keydown', focusOnSlash);
  }, [load]);

  // Back to the same place, once the cards are there again.
  useLayoutEffect(() => {
    if (!complete || !place.current) return;
    scrollTo({ top: place.current.scroll, behavior: 'instant' });
    place.current = null;
  }, [complete]);

  // Remember the place when the reader leaves.
  useEffect(() => {
    const remember = () => history.replaceState({ ...(history.state as object | null), market: { limit, scroll: scrollY } satisfies Place }, '');
    addEventListener('pagehide', remember);
    return () => removeEventListener('pagehide', remember);
  }, [limit]);

  const collections = useMemo(() => new Map(list.collections.map((entry) => [entry.id, entry])), [list]);
  const bySlug = useMemo(() => new Map(list.items.map((item) => [item.slug, item])), [list]);
  /** Sizes of all groups. They set the order of the filters, so it stays the same while filtering. */
  const totals = useMemo(() => {
    const sizes = new Map<string, number>();
    for (const { purpose, collection } of list.items) for (const id of [purpose, collection]) if (id) sizes.set(id, (sizes.get(id) ?? 0) + 1);
    return sizes;
  }, [list]);
  const searching = query !== '';
  const index = useMemo(() => {
    if (!searching) return null;
    const names = new Map([...list.purposes, ...list.collections].map(({ id, name }) => [id, name]));
    const search = new MiniSearch({
      idField: 'slug',
      fields: ['name', 'words', 'summary', 'group'],
      searchOptions: { prefix: true, fuzzy: (term) => (term.length > 3 ? 0.2 : false), combineWith: 'AND', boost: { name: 4, words: 3, group: 2 } },
    });
    search.addAll(
      list.items.map(({ slug, name, summary, purpose, collection }) => ({
        slug,
        name,
        // PlayerCard is also found as "card".
        words: name.replace(/([a-z])([A-Z])/g, '$1 $2'),
        summary,
        group: `${names.get(purpose) ?? ''} ${names.get(collection ?? '') ?? ''}`,
      }))
    );
    return search;
  }, [list, searching]);

  const found = useMemo(
    () => (index && query ? index.search(query).flatMap(({ id }) => bySlug.get(id as string) ?? []) : list.items),
    [index, query, bySlug, list]
  );
  const matches = (item: MarketItem, except?: Facet) =>
    facets.every(({ id }) => id === except || chosen[id] === '' || has(item, id, chosen[id]));
  const shown = found.filter((item) => matches(item));
  const visible = shown.slice(0, limit);
  const more = shown.length > limit;

  const choose = (change: Partial<Chosen>) => {
    const next = { ...chosen, ...change };
    setChosen(next);
    setLimit(batch);
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(next)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(history.state, '', url);
    // Further down the page, go back to the first result.
    const results = resultsRef.current!;
    if (results.getBoundingClientRect().top < parseFloat(getComputedStyle(results).scrollMarginTop)) results.scrollIntoView();
  };

  useEffect(() => {
    if (!more || limit >= automatic) return;
    const observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && setLimit((now) => now + batch), { rootMargin: '600px' });
    observer.observe(endRef.current!);
    return () => observer.disconnect();
  }, [more, limit]);

  const filtered = facets.some(({ id }) => chosen[id] !== '');
  const current = collections.get(chosen.collection);
  const members = new Map<string, MarketItem[]>();
  for (const item of list.items) {
    if (!item.collection) continue;
    const group = members.get(item.collection);
    if (group) group.push(item);
    else members.set(item.collection, [item]);
  }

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
          placeholder={complete ? `Search ${list.items.length.toLocaleString('en')} components` : 'Search components'}
          value={chosen.q}
          onChange={(event) => choose({ q: event.target.value })}
        />
      </div>

      <div className="market-body">
        <div className="market-facets" role="group" aria-label="Filters">
          {facets.map(({ id, title, list: name }) => {
            const counts = new Map<string, number>();
            for (const item of found) {
              if (!matches(item, id)) continue;
              for (const value of id === 'platform' ? item.platforms : [item[id]]) if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
            }
            const options = list[name].filter((option) => counts.has(option.id) || chosen[id] === option.id);
            if (id !== 'platform') options.sort((a, b) => (totals.get(b.id) ?? 0) - (totals.get(a.id) ?? 0));
            const short = id === 'collection' && !everyCollection && options.length > 10;
            return (
              <div key={id} role="group" aria-labelledby={`facet-${id}`}>
                <h2 id={`facet-${id}`}>{title}</h2>
                <ul>
                  {(short ? options.filter((option, place) => place < 8 || option.id === chosen[id]) : options).map((option) => (
                    <li key={option.id}>
                      <button type="button" aria-pressed={chosen[id] === option.id} onClick={() => choose({ [id]: chosen[id] === option.id ? '' : option.id })}>
                        {option.name} <span>{complete ? (counts.get(option.id) ?? 0).toLocaleString('en') : null}</span>
                      </button>
                    </li>
                  ))}
                  {short ? (
                    <li>
                      <button type="button" onClick={() => setEveryCollection(true)}>
                        All {options.length} collections
                      </button>
                    </li>
                  ) : null}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="market-results" ref={resultsRef}>
          {!filtered && !query && list.collections.length > 1 ? (
            <section aria-labelledby="market-collections">
              <h2 id="market-collections">Collections</h2>
              <ul className="market-collections">
                {list.collections.slice(0, 8).map((entry) => (
                  <li key={entry.id}>
                    <button type="button" onClick={() => choose({ collection: entry.id })}>
                      <span className="market-mosaic" aria-hidden="true">
                        {members.get(entry.id)?.slice(0, 4).map(({ slug }) => <img key={slug} src={`/market/pictures/${slug}.webp`} alt="" width="640" height="480" />)}
                      </span>
                      <span>
                        <strong>{entry.name}</strong>
                        {complete ? `${(members.get(entry.id)?.length ?? 0).toLocaleString('en')} components` : null}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="market-head">
            <h2>{current?.name ?? (query ? 'Results' : 'All components')}</h2>
            <p role="status">{complete ? (shown.length === 1 ? '1 component' : `${shown.length.toLocaleString('en')} components`) : null}</p>
            {filtered || query ? (
              <button type="button" className="text-button" onClick={() => choose(nothing)}>
                Clear all
              </button>
            ) : null}
          </div>
          {current ? (
            <p className="market-about">
              {current.summary} <a href={`/market/${current.id}/`}>See {current.name} in use</a>
            </p>
          ) : null}
          {state === 'failed' ? (
            <p className="market-about" role="alert">
              The full list did not load, so some components are missing here.{' '}
              <button type="button" className="text-button" onClick={() => void load()}>
                Try again
              </button>
            </p>
          ) : null}
          {complete && shown.length === 0 ? (
            <p className="market-about">
              Nothing matches. Try fewer words or filters, or <a href="https://github.com/monok-ui/monok-ui/issues/new/choose">suggest a component</a>.
            </p>
          ) : null}

          <div className="market-grid">
            {visible.map((item) => (
              <Card key={item.slug} item={item} live={live === item.slug} onLive={setLive} />
            ))}
          </div>
          <div ref={endRef}>
            {more && limit >= automatic ? (
              <button type="button" className="market-more" onClick={() => setLimit(limit + batch)}>
                Show {Math.min(batch, shown.length - limit)} more
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
