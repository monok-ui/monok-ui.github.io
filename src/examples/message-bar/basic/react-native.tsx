import { useState } from 'react';
import { Text, View } from 'react-native';
import { MessageBar, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [lastSent, setLastSent] = useState('Nothing sent yet');

  return (
    <View style={{ gap: 10, width: '100%', maxWidth: 280 }}>
      <MessageBar placeholder="Write a message" onSend={(text) => setLastSent(text)} />
      <Text style={{ fontSize: 13, color: tokens.colors.fgPrimary }}>Last sent: {lastSent}</Text>
    </View>
  );
}
