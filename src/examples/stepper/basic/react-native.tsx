import { useState } from 'react';
import { View } from 'react-native';
import { Button, Stepper } from '@monok-ui/sculpted-solid/react-native';

const steps = [
  { id: 'cart', label: 'Cart' },
  { id: 'address', label: 'Address' },
  { id: 'payment', label: 'Payment' },
];

export default function Example() {
  const [current, setCurrent] = useState(1);

  return (
    <View style={{ gap: 24, width: '100%' }}>
      <Stepper steps={steps} current={current} onStepClick={setCurrent} />
      <View style={{ alignItems: 'flex-start' }}>
        <Button variant="surface" onPress={() => setCurrent((current + 1) % (steps.length + 1))}>
          {current === steps.length ? 'Start again' : 'Next step'}
        </Button>
      </View>
    </View>
  );
}
