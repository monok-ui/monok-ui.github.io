import { useState } from 'react';
import { PinInput } from '@monok-ui/sculpted-solid/react';

export default function PinInputBasic() {
  const [error, setError] = useState('');

  return (
    <PinInput
      label="Code from the text message"
      name="code"
      description="Try 123456."
      error={error}
      onValueChange={() => setError('')}
      onComplete={(code) => setError(code === '123456' ? '' : 'This code is not right.')}
    />
  );
}
