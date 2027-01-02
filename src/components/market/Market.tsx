import { useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowRightIcon, SearchIcon, XIcon } from 'lucide-react';
import MiniSearch from 'minisearch';
import { designs } from '../../lib/designs';
import { categories, components, type ComponentEntry } from '../../lib/site';
import { Piece } from '../cozy-island/pieces';
import { pieces as glassPieces } from '../liquid-glass/pieces';
import { Solo } from './Solo';

interface Hit {
  id: string;
  name: string;
  home: string;
  href: string;
  summary: string;
  stage: ReactNode;
  look: string;
}

const Pictures = ({ base, tail, prefix }: { base: string; tail: string; prefix: string }) => (
  <>
    <img className={`${prefix}-light`} src={`${base}${tail}`} alt="" loading="lazy" />
    <img className={`${prefix}-dark`} src={`${base}-dark${tail}`} alt="" loading="lazy" />
  </>
);

/** One card for each style that has the component. It is a card of that style, with its picture. */
const hitsOf = (item: ComponentEntry): Hit[] =>
  item.standalone
    ? [{
        id: item.slug, name: item.name, home: 'Belongs to no style', href: `/market/${item.slug}/`, summary: item.summary, look: 'solo',
        stage: <div className="mk-hit-stage" inert><Solo slug={item.slug} /></div>,
      }]
    : designs.filter(({ id }) => item.styles[id]).map(({ id, name, home }) => ({
        id: `${id}-${item.slug}`, name: item.name, home: name, href: `${home}${item.slug}/`, summary: item.summaries?.[id] ?? item.summary, look: id,
        stage: id === 'glass' ? (
          <div className="lg-card-stage" data-theme="light">
            <div className="lg-art" data-mk-glass-backdrop=""><img src={`/liquid-glass/${item.slug}.jpg`} alt="" loading="lazy" /></div>
            <div className="lg-piece" inert>{glassPieces[item.slug]}</div>
          </div>
        ) : (
          <div className="ci-pic">
            <Pictures base={`/cozy-island/${item.slug}`} tail=".webp" prefix="ci" />
            <Piece slug={item.slug} />
          </div>
        ),
      }));

/** Finds a component in every style. Without a search, the posters in `children` are shown. */
export function Market({ children }: { children?: ReactNode }) {
  const [typed, setTyped] = useState('');
  const field = useRef<HTMLInputElement>(null);
  const query = useDeferredValue(typed.trim());

  useEffect(() => {
    // What was typed before the page had started stays.
    setTyped(field.current?.value || new URLSearchParams(location.search).get('q') || '');
    const onSlash = (event: KeyboardEvent) => {
      if (event.key !== '/' || (event.target as HTMLElement).closest('input, textarea, [contenteditable]')) return;
      event.preventDefault();
      field.current?.focus();
    };
    document.addEventListener('keydown', onSlash);
    return () => document.removeEventListener('keydown', onSlash);
  }, []);

  const index = useMemo(() => {
    const search = new MiniSearch({
      idField: 'slug',
      fields: ['name', 'words', 'summary', 'category'],
      searchOptions: { prefix: true, fuzzy: (term) => (term.length > 3 ? 0.2 : false), combineWith: 'AND', boost: { name: 4, words: 3, category: 2 } },
    });
    search.addAll(components.map(({ slug, name, summary, category }) => ({ slug, name, words: name.replace(/([a-z])([A-Z])/g, '$1 $2'), summary, category: categories[category] })));
    return search;
  }, []);

  const hits = useMemo(
    () => (query ? index.search(query).flatMap(({ id }) => hitsOf(components.find(({ slug }) => slug === id)!)) : []),
    [index, query]
  );

  const change = (next: string) => {
    setTyped(next);
    const url = new URL(location.href);
    if (next.trim()) url.searchParams.set('q', next.trim());
    else url.searchParams.delete('q');
    history.replaceState(history.state, '', url);
  };

  return (
    <>
      <div className="mk-head">
        <h1>Market</h1>
        <label className="mk-search">
          <SearchIcon size={24} strokeWidth={2.2} aria-hidden />
          <input ref={field} type="text" aria-label="Find a component in any style" placeholder="Find a component in any style" value={typed} onChange={(event) => change(event.target.value)} autoComplete="off" spellCheck={false} />
          {typed && (
            <button type="button" aria-label="Clear the search" onClick={() => { change(''); field.current?.focus(); }}>
              <XIcon size={22} aria-hidden />
            </button>
          )}
        </label>
      </div>
      <p className="mk-status" role="status">{query ? (hits.length ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'} for “${query}”` : `Nothing is called “${query}”. Try a shorter word.`) : ''}</p>
      {query ? (
        <div className="mk-hits">
          {hits.map(({ id, name, home, href, summary, stage, look }) => (
            <a key={id} className="mk-hit" data-look={look} href={href}>
              {stage}
              <span className="mk-hit-text">
                <b>{name}</b>
                <span>{home}</span>
                <ArrowRightIcon size={22} aria-hidden />
                <small>{summary}</small>
              </span>
            </a>
          ))}
        </div>
      ) : null}
      <div hidden={query !== ''}>{children}</div>
    </>
  );
}
