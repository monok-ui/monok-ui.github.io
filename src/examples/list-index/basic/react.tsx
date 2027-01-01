import { useState } from 'react';
import { ListIndex } from '@monok-ui/sculpted-solid/react';

const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
  id: letter.toLowerCase(),
  label: letter,
}));

export default function ListIndexBasic() {
  const [active, setActive] = useState('a');

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', height: 180 }}>
      <p style={{ margin: 0 }}>Section: {active.toUpperCase()}</p>
      <ListIndex
        aria-label="Contact sections"
        items={sections}
        activeId={active}
        onSelect={setActive}
        style={{ height: 160 }}
      />
    </div>
  );
}
