import { useState } from 'react';
import { ListIndex } from '@monok-ui/react-native';

const items = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
  id: letter.toLowerCase(),
  label: letter,
}));

export default function Example() {
  const [active, setActive] = useState('a');

  return (
    <ListIndex aria-label="Contact sections" items={items} activeId={active} onSelect={setActive} style={{ height: 160 }} />
  );
}
