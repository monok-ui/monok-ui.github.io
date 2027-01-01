import { useState } from 'react';
import { Text, View } from 'react-native';
import { useMonokNative, type WheelColumn, WheelPicker, type WheelValue } from '@monok-ui/sculpted-solid/react-native';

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
  const { tokens } = useMonokNative();
  const [value, setValue] = useState<WheelValue>({ hours: '1', minutes: '30' });

  return (
    <View style={{ gap: 10, width: '100%', maxWidth: 280 }}>
      <WheelPicker aria-label="Duration" columns={columns} value={value} onValueChange={setValue} />
      <Text style={{ fontSize: 13, color: tokens.colors.fgPrimary }}>
        Selected: {value.hours}h {value.minutes}m
      </Text>
    </View>
  );
}
