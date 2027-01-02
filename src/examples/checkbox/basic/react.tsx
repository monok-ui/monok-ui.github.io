import { useState } from 'react';
import { Checkbox, type CheckboxOption } from '@monok-ui/cozy-island/react';

const OPTIONS: CheckboxOption[] = [
  { label: 'Breakfast', value: 'breakfast' },
  { label: 'Airport pickup', value: 'pickup' },
  { label: 'Late checkout', value: 'checkout', disabled: true },
];

export default function Example() {
  const [selected, setSelected] = useState<Array<string | number>>(['breakfast']);

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 320 }}>
      <span style={{ fontWeight: 600 }}>Stay options</span>
      <Checkbox aria-label="Stay options" options={OPTIONS} value={selected} onChange={setSelected} direction="vertical" />
      <span style={{ fontSize: 13 }}>
        Selected: {selected.length > 0 ? selected.join(', ') : 'None'}
      </span>
    </div>
  );
}
