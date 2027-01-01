import { useState } from 'react';
import { View } from 'react-native';
import { Button, Select } from '@monok-ui/sculpted-solid/react-native';

const plans = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];

export default function Example() {
  const [plan, setPlan] = useState('');
  const [error, setError] = useState('');

  return (
    <View style={{ gap: 16 }}>
      <Select
        label="Billing"
        placeholder="Choose a plan"
        items={plans}
        value={plan}
        error={error}
        onValueChange={(value) => {
          setPlan(value);
          setError('');
        }}
      />
      <View style={{ alignItems: 'flex-start' }}>
        <Button onPress={() => setError(plan ? '' : 'Choose how you want to pay')}>Continue</Button>
      </View>
    </View>
  );
}
