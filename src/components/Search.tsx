import { useEffect, useState } from 'react';
import { Select } from '@monok-ui/cozy-island/react';
import entries from '../generated/search.json';

const pages = entries.filter((entry) => entry.page).map((entry) => ({ key: entry.value, label: entry.label }));

/** Header search, built on Cozy Island's searchable Select. */
export default function Search() {
  const [query, setQuery] = useState('');
  const options = [
    ...pages,
    ...(query.trim() ? [{ key: `/market/?q=${encodeURIComponent(query.trim())}`, label: `Search the market for “${query.trim()}”` }] : []),
  ];

  useEffect(() => {
    const focusOnSlash = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.key !== '/' || target.closest('input, textarea, [contenteditable]')) return;
      const input = document.querySelector<HTMLInputElement>('.site-search input');
      if (!input?.offsetParent) return;
      event.preventDefault();
      input.click();
      input.focus();
    };
    document.addEventListener('keydown', focusOnSlash);
    return () => document.removeEventListener('keydown', focusOnSlash);
  }, []);

  return (
    <div className="site-search mk-island">
      <Select
        showSearch
        aria-label="Search the docs"
        placeholder="Search"
        options={options}
        value=""
        onSearch={setQuery}
        notFoundContent="Nothing matches"
        onChange={(key) => {
          setQuery('');
          if (key) window.location.assign(key);
        }}
      />
    </div>
  );
}
