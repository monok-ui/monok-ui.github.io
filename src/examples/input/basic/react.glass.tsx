import { useState } from 'react';
import { Input } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [name, setName] = useState('');
  return <Input aria-label="Name" placeholder="Name" value={name} onValueChange={setName} style={{ width: 240 }} />;
}
