import { useState } from 'react';
import { Checkbox } from '@monok-ui/react-native';

export default function Example() {
  const [on, setOn] = useState<boolean | 'indeterminate'>(true);

  return <Checkbox label="Email me product updates" checked={on} onCheckedChange={setOn} />;
}
