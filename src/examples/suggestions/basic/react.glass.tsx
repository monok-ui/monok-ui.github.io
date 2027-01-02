import { useState } from 'react';
import { Suggestions } from '@monok-ui/liquid-glass/react';

const items = ['Why are there two high tides?', 'Plan a walk on the beach', 'Explain spring tides'];

export default function Example() {
  const [chosen, setChosen] = useState('Choose one to send it.');

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 420 }}>
      <Suggestions items={items} onSelect={setChosen} />
      <p role="status" style={{ margin: 0, fontSize: 13 }}>{chosen}</p>
    </div>
  );
}
