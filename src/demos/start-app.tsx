import { useState } from 'react';
import { Button, MonokProvider, Select } from '@monok-ui/react';
import '@monok-ui/react/styles.css';

const sizes = [
  { value: 'small', label: 'Small' },
  { value: 'large', label: 'Large' },
];

export default function App() {
  const [size, setSize] = useState('small');
  const [orders, setOrders] = useState(0);

  return (
    <MonokProvider style={{ background: 'white', color: 'black', padding: 24, borderRadius: 16 }}>
      <div style={{ display: 'grid', gap: 16, width: 240 }}>
        <Select label="Coffee" items={sizes} value={size} onValueChange={setSize} />
        <Button onClick={() => setOrders(orders + 1)}>Order {size}</Button>
        <span role="status">Orders: {orders}</span>
      </div>
    </MonokProvider>
  );
}
