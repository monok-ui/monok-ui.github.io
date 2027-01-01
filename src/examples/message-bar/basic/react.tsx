import { useState } from 'react';
import { MessageBar } from '@monok-ui/sculpted-solid/react';

export default function MessageBarBasic() {
  const [lastSent, setLastSent] = useState('Nothing sent yet');

  return (
    <div style={{ display: 'grid', gap: 10, maxWidth: 280, width: '100%' }}>
      <MessageBar
        placeholder="Write a message"
        onSend={(text) => setLastSent(text)}
      />
      <span style={{ fontSize: 13 }}>Last sent: {lastSent}</span>
    </div>
  );
}
