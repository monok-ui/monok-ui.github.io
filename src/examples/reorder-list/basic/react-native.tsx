import { useState } from 'react';
import { Text, View } from 'react-native';
import { ReorderList, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const items = [
  { id: 'coffee', label: 'Make coffee', description: '07:30' },
  { id: 'inbox', label: 'Read inbox', description: '08:00' },
  { id: 'standup', label: 'Team standup', description: '09:30' },
];

export default function Example() {
  const { tokens } = useMonokNative();
  const [order, setOrder] = useState(items.map((item) => item.id));

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <ReorderList aria-label="Morning routine" items={items} onReorder={setOrder} />
      <Text style={{ color: tokens.colors.fgPrimary }}>Order: {order.join(' → ')}</Text>
    </View>
  );
}
