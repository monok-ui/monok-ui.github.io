import { useState } from 'react';
import { Text } from 'react-native';
import { Card, ContextMenu, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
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
        <Text style={{ marginTop: 12, color: tokens.colors.fgPrimary }}>Last action: {last}</Text>
      </Card>
    </ContextMenu>
  );
}
