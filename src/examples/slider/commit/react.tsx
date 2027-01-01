import { useState } from 'react';
import { Slider } from '@monok-ui/sculpted-solid/react';

export default function SliderCommit() {
  const [saved, setSaved] = useState(300);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Slider
        label="Highest price"
        showValue
        min={100}
        max={1000}
        step={50}
        defaultValue={saved}
        onValueCommit={setSaved}
        formatValue={(value) => `$${value}`}
      />
      <output>Searching up to ${saved}</output>
    </div>
  );
}
