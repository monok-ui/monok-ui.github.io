import { useState } from 'react';
import { Switch } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [on, setOn] = useState(true);
  return <Switch aria-label="Wi-Fi" checked={on} onCheckedChange={setOn} />;
}
