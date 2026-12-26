import { useState } from 'react';
import { Switch } from '@monok-ui/react-native';

export default function Example() {
  const [on, setOn] = useState<boolean>(true);

  return <Switch label="Quiet hours" checked={on} onCheckedChange={setOn} />;
}
