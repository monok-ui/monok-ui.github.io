import { useState } from 'react';
import { Select } from '@monok-ui/cozy-island/react';

const OPTIONS = [
  { key: 'coffee', label: 'Coffee' },
  { key: 'tea', label: 'Green tea' },
  { key: 'cocoa', label: 'Hot cocoa' },
  { key: 'lemonade', label: 'Lemonade' },
  { key: 'water', label: 'Sparkling water' },
];

export default function Example() {
  const [drink, setDrink] = useState('tea');

  return (
    <div style={{ display: 'grid', gap: 6, width: '100%', maxWidth: 300 }}>
      <span>Drink</span>
      <Select
        aria-label="Drink"
        options={OPTIONS}
        value={drink}
        onChange={setDrink}
        showSearch
        allowClear
        placeholder="Choose a drink"
      />
    </div>
  );
}
