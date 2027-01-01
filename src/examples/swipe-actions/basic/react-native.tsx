import { useState } from 'react';
import { Text, View } from 'react-native';
import { List, ListItem, SwipeActions, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [last, setLast] = useState('Swipe the row left or right');

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <List aria-label="Messages">
        <SwipeActions
          leading={[{ id: 'pin', label: 'Pin', onAction: () => setLast('Pinned') }]}
          trailing={[
            { id: 'archive', label: 'Archive', onAction: () => setLast('Archived') },
            { id: 'delete', label: 'Delete', destructive: true, onAction: () => setLast('Deleted') },
          ]}
        >
          <ListItem title="Quarterly budget" description="Dana sent a file" />
        </SwipeActions>
      </List>
      <Text style={{ color: tokens.colors.fgPrimary }}>{last}</Text>
    </View>
  );
}
