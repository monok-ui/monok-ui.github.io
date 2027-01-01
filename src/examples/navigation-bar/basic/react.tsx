import { useState } from 'react';
import { BackButton, Button, NavigationBar } from '@monok-ui/sculpted-solid/react';

export default function NavigationBarBasic() {
  const [status, setStatus] = useState('Scroll to collapse the title');

  return (
    <div style={{ height: 220, overflowY: 'auto', width: '100%' }}>
      <NavigationBar
        title="Inbox"
        subtitle="3 unread"
        largeTitle
        leading={<BackButton label="Mailboxes" onClick={() => setStatus('Went back to Mailboxes')} />}
        trailing={
          <Button variant="ghost" size="sm" onPress={() => setStatus('Opened Edit mode')}>
            Edit
          </Button>
        }
      />
      <div style={{ display: 'grid', gap: 12, padding: 16 }}>
        <p style={{ margin: 0 }}>{status}</p>
        <p style={{ margin: 0 }}>Quarterly budget review</p>
        <p style={{ margin: 0 }}>Flight confirmation to Lisbon</p>
        <p style={{ margin: 0 }}>Design review notes</p>
        <p style={{ margin: 0 }}>Invoice 2048 paid</p>
        <p style={{ margin: 0 }}>Team lunch on Friday</p>
      </div>
    </div>
  );
}
