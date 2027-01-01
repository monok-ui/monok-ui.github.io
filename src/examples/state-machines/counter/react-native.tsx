import { Text, View } from 'react-native';
import { createStoreMachine } from '@monok-ui/core/kernel';
import { useRnMachine } from '@monok-ui/adapters/react-native';
import { Button, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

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

export default function Example({ max = 5 }: Partial<StepperProps>) {
  const { tokens } = useMonokNative();
  const [count, send] = useRnMachine(createStepper, { max });

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Button variant="surface" aria-label="Remove one" onPress={() => send({ type: 'REMOVE' })}>
        −
      </Button>
      <Text aria-live="polite" style={{ color: tokens.colors.fgPrimary }}>
        {count} of {max} tickets
      </Text>
      <Button variant="surface" aria-label="Add one" onPress={() => send({ type: 'ADD' })}>
        +
      </Button>
    </View>
  );
}
