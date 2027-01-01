import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, DropdownMenu, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [last, setLast] = useState('nothing yet');

  return (
    <View style={{ gap: 16, alignItems: 'flex-start' }}>
      <DropdownMenu
        trigger={<Button variant="surface">Project actions</Button>}
        onSelect={(item) => setLast(item.label)}
        items={[
          { id: 'rename', label: 'Rename' },
          { id: 'duplicate', label: 'Duplicate' },
          { id: 'transfer', label: 'Transfer ownership', disabled: true },
          { type: 'separator' },
          { id: 'delete', label: 'Delete project', destructive: true },
        ]}
      />
      <Text style={{ color: tokens.colors.fgPrimary }}>Last action: {last}</Text>
    </View>
  );
}
