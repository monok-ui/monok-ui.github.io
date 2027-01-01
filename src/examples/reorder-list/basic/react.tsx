import { useState } from 'react';
import { ReorderList } from '@monok-ui/sculpted-solid/react';

const initialItems = [
  { id: 'coffee', label: 'Make coffee', description: '07:30' },
  { id: 'inbox', label: 'Read inbox', description: '08:00' },
  { id: 'standup', label: 'Team standup', description: '09:30' },
];

export default function ReorderListBasic() {
  const [order, setOrder] = useState(initialItems.map((item) => item.id));

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <ReorderList aria-label="Morning routine" items={initialItems} onReorder={setOrder} />
      <p style={{ margin: 0 }}>Order: {order.join(' → ')}</p>
    </div>
  );
}
