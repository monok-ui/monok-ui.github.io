import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, CommandPalette, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const commands = [
  { id: 'new-task', label: 'New task', group: 'Create', shortcut: 'N' },
  { id: 'new-project', label: 'New project', group: 'Create' },
  { id: 'inbox', label: 'Go to inbox', group: 'Go to', keywords: ['mail', 'messages'] },
  { id: 'calendar', label: 'Go to calendar', group: 'Go to' },
  { id: 'theme', label: 'Change theme', group: 'Settings', keywords: ['dark', 'light'] },
];

export default function Example() {
  const { tokens } = useMonokNative();
  const [last, setLast] = useState('nothing yet');

  return (
    <View style={{ gap: 16, alignItems: 'flex-start' }}>
      <CommandPalette
        items={commands}
        trigger={<Button variant="surface">Find a command</Button>}
        onSelect={(command) => setLast(command.label)}
      />
      <Text style={{ color: tokens.colors.fgPrimary }}>Last command: {last}</Text>
    </View>
  );
}
