import { useState } from 'react';
import { Avatar, Message, MessageBar, MessageList } from '@monok-ui/sculpted-solid/react';

interface Entry {
  id: number;
  from: 'me' | 'other';
  author?: string;
  text: string;
  time?: string;
  status?: string;
}

const seed: Entry[] = [
  { id: 1, from: 'other', author: 'Ada', text: "Did Tuesday's notes arrive?" },
  { id: 2, from: 'other', author: 'Ada', text: 'I updated the schedule.', time: '09:40' },
  { id: 3, from: 'me', text: 'Yes, reading them now.', time: '09:41', status: 'Read' },
];

export default function MessageListBasic() {
  const [entries, setEntries] = useState<Entry[]>(seed);
  const [draft, setDraft] = useState('');

  const send = (text: string) => {
    setEntries((prev) => [...prev, { id: prev.length + 1, from: 'me', text, status: 'Sent' }]);
    setDraft('');
  };

  return (
    <div style={{ display: 'grid', gap: 10, maxWidth: 280, width: '100%' }}>
      <MessageList
        aria-label="Project chat"
        style={{ height: 280, overflowY: 'auto' }}
      >
        {entries.map((entry) => (
          <Message
            key={entry.id}
            from={entry.from}
            author={entry.author}
            avatar={entry.from === 'other' ? <Avatar name="Ada" size="sm" /> : undefined}
            time={entry.time}
            status={entry.status}
          >
            {entry.text}
          </Message>
        ))}
      </MessageList>
      <MessageBar value={draft} onValueChange={setDraft} onSend={send} />
    </div>
  );
}
