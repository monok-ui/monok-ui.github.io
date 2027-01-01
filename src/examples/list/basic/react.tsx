import { useState } from 'react';
import { List, ListItem, Switch } from '@monok-ui/sculpted-solid/react';

export default function ListBasic() {
  const [quiet, setQuiet] = useState(true);
  const [status, setStatus] = useState('Settings');

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <List header="Settings" footer="Synced two minutes ago">
        <ListItem
          title="Wi-Fi"
          value="Studio"
          chevron
          onPress={() => setStatus('Opened Wi-Fi')}
        />
        <ListItem
          title="Quiet hours"
          description="Silence alerts overnight"
          action={<Switch aria-label="Quiet hours" checked={quiet} onCheckedChange={setQuiet} />}
        />
        <ListItem
          title="Sign out"
          destructive
          onPress={() => setStatus('Signed out')}
        />
      </List>
      <p style={{ margin: 0 }}>{status}</p>
    </div>
  );
}
