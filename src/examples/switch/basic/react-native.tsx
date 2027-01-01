import { useState } from 'react';
import { Switch } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [quiet, setQuiet] = useState(false);

  return <Switch label="Quiet hours" checked={quiet} onCheckedChange={setQuiet} />;
}
