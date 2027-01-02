import { useState } from 'react';
import { Button, Select } from '@monok-ui/cozy-island/react';
import '@monok-ui/cozy-island/styles.css';

const sizes = [
  { key: 'small', label: 'Small' },
  { key: 'large', label: 'Large' },
];

export default function App() {
  const [size, setSize] = useState('small');
  const [orders, setOrders] = useState(0);

  return (
    <div style={{ display: 'grid', gap: 16, width: 240 }}>
      <Select aria-label="Coffee" options={sizes} value={size} onChange={setSize} />
      <Button type="primary" onClick={() => setOrders(orders + 1)}>Order {size}</Button>
      <span role="status">Orders: {orders}</span>
    </div>
  );
}
