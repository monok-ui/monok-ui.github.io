import { useState } from 'react';
import { PinInput } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [error, setError] = useState('');

  return (
    <PinInput
      label="Code from the text message"
      description="Try 123456."
      error={error}
      onValueChange={() => setError('')}
      onComplete={(code) => setError(code === '123456' ? '' : 'This code is not right.')}
    />
  );
}
