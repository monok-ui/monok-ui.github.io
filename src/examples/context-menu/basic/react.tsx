import { useState } from 'react';
import { Card, ContextMenu } from '@monok-ui/sculpted-solid/react';

export default function ContextMenuBasic() {
  const [last, setLast] = useState('nothing yet');

  return (
    <ContextMenu
      onSelect={(item) => setLast(item.label)}
      items={[
        { id: 'open', label: 'Open' },
        { id: 'rename', label: 'Rename', shortcut: 'F2' },
        { type: 'separator' },
        { id: 'delete', label: 'Delete', destructive: true },
      ]}
    >
      <Card title="Budget 2027" description="Right-click this card" headingLevel={2}>
        Last action: {last}
      </Card>
    </ContextMenu>
  );
}
