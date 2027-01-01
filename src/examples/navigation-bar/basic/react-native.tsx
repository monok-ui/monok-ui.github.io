import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { BackButton, Button, NavigationBar, useMonokNative, useScrollOffset } from '@monok-ui/sculpted-solid/react-native';

const subjects = [
  'Quarterly budget review',
  'Flight confirmation to Lisbon',
  'Design review notes',
  'Invoice 2048 paid',
  'Team lunch on Friday',
];

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;
  const scroll = useScrollOffset();
  const [status, setStatus] = useState('Scroll to collapse the title');

  return (
    <View style={{ height: 220 }}>
      <NavigationBar
        title="Inbox"
        subtitle="3 unread"
        largeTitle
        scrollOffset={scroll.scrollOffset}
        leading={<BackButton label="Mailboxes" onPress={() => setStatus('Went back to Mailboxes')} />}
        trailing={
          <Button variant="ghost" size="sm" onPress={() => setStatus('Opened Edit mode')}>
            Edit
          </Button>
        }
      />
      <ScrollView
        onScroll={scroll.onScroll}
        scrollEventThrottle={scroll.scrollEventThrottle}
        contentContainerStyle={{ gap: 12, padding: 16 }}
      >
        <Text style={{ color }}>{status}</Text>
        {subjects.map((subject) => (
          <Text key={subject} style={{ color }}>
            {subject}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}
