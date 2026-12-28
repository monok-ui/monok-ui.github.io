import { useState } from 'react';
import { Text } from 'react-native';
import { Card, ContextMenu } from '@monok-ui/react-native';

export default function Example() {
  const [last, setLast] = useState('nothing yet');

  return (
    <ContextMenu
      onSelect={(item) => setLast(item.label)}
      items={[
        { id: 'open', label: 'Open' },
        { id: 'rename', label: 'Rename' },
        { type: 'separator' },
        { id: 'delete', label: 'Delete', destructive: true },
      ]}
    >
      <Card title="Budget 2027" description="Press and hold this card">
        <Text>Last action: {last}</Text>
      </Card>
    </ContextMenu>
  );
}
