import { useState } from 'react';
import { Text, View } from 'react-native';
import { ActionSheet, Button, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [choice, setChoice] = useState('None yet');

  return (
    <View style={{ gap: 12, alignItems: 'flex-start' }}>
      <ActionSheet
        trigger={<Button variant="surface">Share note</Button>}
        title="Meeting notes"
        description="Choose what to do with this copy."
        onSelect={(id) => setChoice(id)}
        items={[
          { id: 'copy-link', label: 'Copy link' },
          { id: 'duplicate', label: 'Duplicate' },
          { id: 'delete', label: 'Delete note', destructive: true },
        ]}
      />
      <Text style={{ fontSize: 13, color: tokens.colors.fgPrimary }}>Last choice: {choice}</Text>
    </View>
  );
}
