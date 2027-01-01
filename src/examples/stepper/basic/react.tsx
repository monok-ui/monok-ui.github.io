import { useState } from 'react';
import { Button, Stepper } from '@monok-ui/sculpted-solid/react';

const steps = [
  { id: 'cart', label: 'Cart' },
  { id: 'address', label: 'Address' },
  { id: 'payment', label: 'Payment' },
];

export default function StepperBasic() {
  const [current, setCurrent] = useState(1);

  return (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start', width: '100%' }}>
      <Stepper steps={steps} current={current} onStepClick={setCurrent} style={{ width: '100%' }} />
      <Button variant="surface" onClick={() => setCurrent((current + 1) % (steps.length + 1))}>
        {current === steps.length ? 'Start again' : 'Next step'}
      </Button>
    </div>
  );
}
