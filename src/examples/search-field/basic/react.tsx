import { useState } from 'react';
import { SearchField } from '@monok-ui/sculpted-solid/react';

const cities = ['Lisbon', 'London', 'Lyon', 'Lima'];

export default function SearchFieldBasic() {
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const matches = cities.filter((city) => city.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <SearchField
        value={query}
        onValueChange={setQuery}
        onSubmit={setSubmitted}
        cancelable
        placeholder="Search cities"
        aria-label="Search cities"
      />
      <p style={{ margin: 0 }}>
        {matches.length} match(es): {matches.join(', ') || 'none'}
        {submitted ? ` (searched "${submitted}")` : ''}
      </p>
    </div>
  );
}
