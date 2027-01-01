import { useState } from 'react';
import { View } from 'react-native';
import { Avatar, Message, MessageBar, MessageList } from '@monok-ui/sculpted-solid/react-native';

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

export default function Example() {
  const [entries, setEntries] = useState<Entry[]>(seed);
  const [draft, setDraft] = useState('');

  const send = (text: string) => {
    setEntries((prev) => [...prev, { id: prev.length + 1, from: 'me', text, status: 'Sent' }]);
    setDraft('');
  };

  return (
    <View style={{ gap: 10, width: '100%', maxWidth: 280 }}>
      <View style={{ height: 240 }}>
        <MessageList aria-label="Project chat">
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
      </View>
      <MessageBar value={draft} onValueChange={setDraft} onSend={send} />
    </View>
  );
}
