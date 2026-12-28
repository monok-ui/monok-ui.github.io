import { useState } from 'react';
import { ReorderList } from '@monok-ui/react-native';

const items = [
  { id: 'coffee', label: 'Make coffee', description: '07:30' },
  { id: 'inbox', label: 'Read inbox', description: '08:00' },
  { id: 'standup', label: 'Team standup', description: '09:30' },
];

export default function Example() {
  const [, setOrder] = useState(items.map((item) => item.id));

  return <ReorderList aria-label="Morning routine" items={items} onReorder={setOrder} />;
}
