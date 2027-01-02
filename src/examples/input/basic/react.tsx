import { useState } from 'react';
import { SearchIcon } from 'lucide-react';
import { Input } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [query, setQuery] = useState('Oat milk');

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 320 }}>
      <label style={{ display: 'grid', gap: 6 }}>
        <span>Search pantry</span>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
          prefix={<SearchIcon size={16} aria-hidden />}
          placeholder="Search items..."
          allowClear
        />
      </label>
      <label style={{ display: 'grid', gap: 6 }}>
        <span>Email</span>
        <Input type="email" placeholder="alex@example.com" status="error" />
      </label>
    </div>
  );
}
