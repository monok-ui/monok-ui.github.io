import { useState } from 'react';
import { Input } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [email, setEmail] = useState('');

  return (
    <Input
      label="Work email"
      placeholder="you@company.com"
      description="Used for receipts only."
      value={email}
      onValueChange={setEmail}
      inputProps={{ keyboardType: 'email-address', autoCapitalize: 'none' }}
    />
  );
}
