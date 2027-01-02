import './pieces.css';
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button, ScrollArea, SearchField } from '@monok-ui/liquid-glass/react';
import { glassComponents, install } from '../../lib/liquid-glass';
import { ModeSwitch } from './ModeSwitch';
import { pieces } from './pieces';
import { getSearchQuery, OVERVIEW_SCROLL_KEY, readScroll, saveScroll, setSearchQuery, subscribeSearchQuery } from './state';

export function Overview() {
  const query = useSyncExternalStore(subscribeSearchQuery, getSearchQuery, () => '');
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useLayoutEffect(() => {
    const scroll = view.current;
    if (!scroll) return;
    const saved = readScroll(OVERVIEW_SCROLL_KEY);
    if (saved !== null) {
      scroll.scrollTop = saved;
    }
    const keep = () => saveScroll(OVERVIEW_SCROLL_KEY, scroll.scrollTop);
    scroll.addEventListener('scroll', keep, { passive: true });
    return () => scroll.removeEventListener('scroll', keep);
  }, []);

  const copyInstall = () => {
    void navigator.clipboard.writeText(install).then(() => {
      setDone(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setDone(false), 1400);
    });
  };

  const needle = query.trim().toLowerCase();
  const shown = needle
    ? glassComponents.filter((c) => c.name.toLowerCase().includes(needle))
    : glassComponents;

  return (
    <ScrollArea ref={view} bar={68} className="lg-scroll" tabIndex={0}>
      <main className="lg-over">
        <header>
          <h1>Liquid Glass</h1>
          <p>React components made of glass that bends, frosts and lights what is behind it.</p>
          <div className="lg-over-controls">
            <SearchField
              aria-label="Find a component"
              placeholder="Find a component"
              value={query}
              onValueChange={setSearchQuery}
            />
            <ModeSwitch />
          </div>
          <div className="lg-get">
            <Button
              variant="filled"
              size="lg"
              className="lg-command"
              onClick={copyInstall}
              aria-label={done ? 'Copied' : `Copy ${install}`}
            >
              <code>{install}</code>
              {done ? <Check aria-hidden /> : <Copy aria-hidden />}
            </Button>
            <small className="lg-note">
              Not on npm yet. <a href="/start/">Build it from source</a>.
            </small>
          </div>
        </header>

        <div className="lg-grid">
          {shown.map((c) => (
            <a key={c.slug} href={c.href}>
              <div className="lg-card-stage" data-card={c.slug}>
                <div className="lg-art" data-mk-glass-backdrop="">
                  <img className="lg-img-light" src={`/liquid-glass/${c.slug}.jpg`} alt="" loading="lazy" />
                  <img className="lg-img-dark" src={`/liquid-glass/${c.slug}-dark.jpg`} alt="" loading="lazy" />
                </div>
                <div className="lg-piece" inert>
                  {pieces[c.slug]}
                </div>
              </div>
              <h2>{c.name}</h2>
              <p>{c.summary}</p>
            </a>
          ))}
        </div>

        {shown.length ? null : <p className="lg-none">No component is called “{query}”.</p>}
      </main>
    </ScrollArea>
  );
}
