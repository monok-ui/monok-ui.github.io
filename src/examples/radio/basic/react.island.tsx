import { useState } from 'react';
import { Radio, type RadioOption } from '@monok-ui/cozy-island/react';

const OPTIONS: RadioOption[] = [
  { label: 'Standard (3–5 days)', value: 'standard' },
  { label: 'Express (1–2 days)', value: 'express' },
  { label: 'Same day (unavailable)', value: 'same-day', disabled: true },
];

export default function Example() {
  const [method, setMethod] = useState<string | number>('standard');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 320 }}>
      <span style={{ fontWeight: 600 }}>Shipping speed</span>
      <Radio aria-label="Shipping speed" options={OPTIONS} value={method} onChange={setMethod} direction="vertical" />
      <span style={{ fontSize: 13 }}>Selected: {method}</span>
    </div>
  );
}
