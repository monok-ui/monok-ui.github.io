import { useState } from 'react';
import { Text, View } from 'react-native';
import { List, ListItem, Switch, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [quiet, setQuiet] = useState(true);
  const [status, setStatus] = useState('Settings');

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <List header="Settings" footer="Synced two minutes ago">
        <ListItem title="Wi-Fi" value="Studio" chevron onPress={() => setStatus('Opened Wi-Fi')} />
        <ListItem
          title="Quiet hours"
          description="Silence alerts overnight"
          action={<Switch aria-label="Quiet hours" checked={quiet} onCheckedChange={setQuiet} />}
        />
        <ListItem title="Sign out" destructive onPress={() => setStatus('Signed out')} />
      </List>
      <Text style={{ color: tokens.colors.fgPrimary }}>{status}</Text>
    </View>
  );
}
