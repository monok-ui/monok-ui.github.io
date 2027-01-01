import { useState } from 'react';
import { RadioGroup } from '@monok-ui/sculpted-solid/react-native';

const plans = [
  { value: 'free', label: 'Free', description: 'One project' },
  { value: 'team', label: 'Team', description: 'Up to ten people' },
  { value: 'company', label: 'Company', description: 'Ask us first', disabled: true },
];

export default function Example() {
  const [plan, setPlan] = useState('free');

  return <RadioGroup label="Plan" items={plans} value={plan} onValueChange={setPlan} />;
}
