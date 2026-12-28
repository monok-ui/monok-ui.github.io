import { useState } from 'react';
import { WheelPicker, type WheelColumn, type WheelValue } from '@monok-ui/react-native';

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

export default function Example() {
  const [value, setValue] = useState<WheelValue>({ hours: '1', minutes: '30' });
  return <WheelPicker aria-label="Duration" columns={columns} value={value} onValueChange={setValue} />;
}
