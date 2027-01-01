import { useState } from 'react';
import { Button, DropdownMenu } from '@monok-ui/sculpted-solid/react';

export default function MenuBasic() {
  const [last, setLast] = useState('nothing yet');

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <DropdownMenu
        trigger={<Button variant="surface">Project actions</Button>}
        onSelect={(item) => setLast(item.label)}
        items={[
          { id: 'rename', label: 'Rename', shortcut: 'F2' },
          { id: 'duplicate', label: 'Duplicate' },
          { id: 'transfer', label: 'Transfer ownership', disabled: true },
          { type: 'separator' },
          { id: 'delete', label: 'Delete project', destructive: true },
        ]}
      />
      <span>Last action: {last}</span>
    </div>
  );
}
