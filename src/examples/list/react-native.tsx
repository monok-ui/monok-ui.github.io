import { useState } from 'react';
import { List, ListItem, Switch } from '@monok-ui/react-native';

export default function Example() {
  const [quiet, setQuiet] = useState(true);

  return (
    <List header="Settings" footer="Synced two minutes ago">
      <ListItem title="Wi-Fi" value="Studio" chevron onPress={() => console.log('Wi-Fi')} />
      <ListItem
        title="Quiet hours"
        description="Silence alerts overnight"
        action={<Switch aria-label="Quiet hours" checked={quiet} onCheckedChange={setQuiet} />}
      />
      <ListItem title="Sign out" destructive onPress={() => console.log('Sign out')} />
    </List>
  );
}
