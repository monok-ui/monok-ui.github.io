import { useState } from 'react';
import { Glass, Stepper } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [copies, setCopies] = useState(3);
  return (
    <Glass
      variant="regular"
      style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '10px 10px 10px 20px', borderRadius: 99 }}
    >
      <span>Copies: {copies}</span>
      <Stepper aria-label="Copies" value={copies} onValueChange={setCopies} min={1} max={10} />
    </Glass>
  );
}
