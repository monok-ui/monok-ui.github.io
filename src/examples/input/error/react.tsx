import { useState } from 'react';
import { Input } from '@monok-ui/sculpted-solid/react';

export default function InputError() {
  const [name, setName] = useState('my project');
  const error = /^[a-z0-9-]+$/.test(name) ? '' : 'Use lowercase letters, numbers and dashes';

  return (
    <Input label="Project name" value={name} onValueChange={setName} error={error} />
  );
}
