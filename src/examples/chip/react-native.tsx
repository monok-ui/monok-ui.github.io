import { useState } from 'react';
import { Chip } from '@monok-ui/react-native';

export default function Example() {
  const [selected, setSelected] = useState(true);
  const [shown, setShown] = useState(true);

  if (!shown) return null;

  return (
    <Chip selected={selected} onSelectedChange={setSelected} onRemove={() => setShown(false)}>
      Design
    </Chip>
  );
}
