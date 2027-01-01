import { useState } from 'react';
import { type WheelColumn, WheelPicker, type WheelValue } from '@monok-ui/sculpted-solid/react';

const columns: WheelColumn[] = [
  {
    id: 'hours',
    label: 'Hours',
    suffix: 'h',
    items: Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: String(i) })),
  },
  {
    id: 'minutes',
    label: 'Minutes',
    suffix: 'm',
    items: ['0', '15', '30', '45'].map((v) => ({ value: v, label: v.padStart(2, '0') })),
  },
];

export default function WheelPickerBasic() {
  const [value, setValue] = useState<WheelValue>({ hours: '1', minutes: '30' });

  return (
    <div style={{ display: 'grid', gap: 10, maxWidth: 280, width: '100%' }}>
      <WheelPicker
        aria-label="Duration"
        columns={columns}
        value={value}
        onValueChange={setValue}
      />
      <span style={{ fontSize: 13 }}>
        Selected: {value.hours}h {value.minutes}m
      </span>
    </div>
  );
}
