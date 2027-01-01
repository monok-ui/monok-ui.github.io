import { createStoreMachine } from '@monok-ui/core/kernel';
import { useMachine } from '@monok-ui/adapters/react';
import { Button } from '@monok-ui/sculpted-solid/react';

interface StepperProps {
  max: number;
  onChange?: (count: number) => void;
}

type StepperEvent = { type: 'ADD' } | { type: 'REMOVE' };

function createStepper(initialProps: StepperProps) {
  return createStoreMachine<number, StepperEvent, StepperProps>({
    initialState: 1,
    initialProps,
    reduce(count, event, props, effects) {
      const next = event.type === 'ADD' ? Math.min(count + 1, props.max) : Math.max(count - 1, 0);
      if (next !== count) effects.defer(() => props.onChange?.(next));
      return next;
    },
  });
}

export default function Stepper({ max = 5 }: Partial<StepperProps>) {
  const [count, send] = useMachine(createStepper, { max });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Button variant="surface" aria-label="Remove one" onClick={() => send({ type: 'REMOVE' })}>
        −
      </Button>
      <output aria-live="polite">
        {count} of {max} tickets
      </output>
      <Button variant="surface" aria-label="Add one" onClick={() => send({ type: 'ADD' })}>
        +
      </Button>
    </div>
  );
}
