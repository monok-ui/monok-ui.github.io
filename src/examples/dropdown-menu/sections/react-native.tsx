import { useState } from 'react';
import { Button, DropdownMenu } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [sort, setSort] = useState('Newest');

  return (
    <DropdownMenu
      align="end"
      trigger={<Button variant="surface">{`Sort: ${sort}`}</Button>}
      items={[
        { type: 'label', label: 'By date' },
        { id: 'new', label: 'Newest first', onSelect: () => setSort('Newest') },
        { id: 'old', label: 'Oldest first', onSelect: () => setSort('Oldest') },
        { type: 'label', label: 'By name' },
        { id: 'az', label: 'A to Z', onSelect: () => setSort('A to Z') },
      ]}
    />
  );
}
