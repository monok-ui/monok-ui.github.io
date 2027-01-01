import { useState } from 'react';
import { Button, Select } from '@monok-ui/sculpted-solid/react';

const plans = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];

export default function SelectError() {
  const [plan, setPlan] = useState('');
  const [error, setError] = useState('');

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <Select
        style={{ width: '100%' }}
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
      <Button onClick={() => setError(plan ? '' : 'Choose how you want to pay')}>Continue</Button>
    </div>
  );
}
