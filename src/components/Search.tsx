import { useEffect, useRef, useState } from 'react';
import { Combobox } from '@monok-ui/sculpted-solid/react';
import entries from '../generated/search.json';
import { SiteChrome } from '../runtime/stage';

const pages = entries.filter((entry) => entry.page);

/** Header search, built on the library's own Combobox. */
export default function Search() {
  const ref = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const focusOnSlash = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== '/' || target.closest('input, textarea, [contenteditable]')) return;
      if (!ref.current?.offsetParent) return;
      event.preventDefault();
      ref.current.focus();
    };
    document.addEventListener('keydown', focusOnSlash);
    return () => document.removeEventListener('keydown', focusOnSlash);
  }, []);

  return (
    <SiteChrome>
      <Combobox
        ref={ref}
        className="site-search"
        aria-label="Search the docs"
        placeholder="Search"
        emptyLabel="Nothing matches"
        align="end"
        items={query ? [...entries, { value: `/market/?q=${encodeURIComponent(query)}`, label: `Search the market for “${query}”`, description: '', page: true }] : pages}
        value=""
        inputValue={query}
        onInputValueChange={setQuery}
        onValueChange={(url) => {
          if (url) window.location.assign(url);
        }}
      />
    </SiteChrome>
  );
}
