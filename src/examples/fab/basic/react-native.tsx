import { useState } from 'react';
import { Text, View } from 'react-native';
import { Fab, useMonokNative } from '@monok-ui/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;
  const [last, setLast] = useState('None yet');

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end', minHeight: 150 }}>
      <Fab label="New draft" extended onPress={() => setLast('New draft')} />
      <Fab
        label="Create"
        items={[
          { id: 'note', label: 'Note', icon: <Text style={{ color }}>N</Text>, onSelect: () => setLast('Note') },
          { id: 'photo', label: 'Photo', icon: <Text style={{ color }}>P</Text>, onSelect: () => setLast('Photo') },
        ]}
      />
      <Text style={{ fontSize: 13, color }}>Last action: {last}</Text>
    </View>
  );
}
