import { useState } from 'react';
import { Text, View } from 'react-native';
import { EditMenu, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;
  const [last, setLast] = useState('Press and hold the text above');

  return (
    <View style={{ gap: 10, maxWidth: 280 }}>
      <EditMenu
        items={[
          { id: 'copy', label: 'Copy', onSelect: () => setLast('Copied') },
          { id: 'highlight', label: 'Highlight', onSelect: () => setLast('Highlighted') },
          { id: 'comment', label: 'Comment', onSelect: () => setLast('Comment added') },
          { id: 'translate', label: 'Translate', onSelect: () => setLast('Translated') },
        ]}
      >
        <Text style={{ lineHeight: 21, color }}>
          Release notes for version two include shorter menus, faster wheels and cleaner contrast in dark mode.
        </Text>
      </EditMenu>
      <Text style={{ fontSize: 13, color }}>{last}</Text>
    </View>
  );
}
