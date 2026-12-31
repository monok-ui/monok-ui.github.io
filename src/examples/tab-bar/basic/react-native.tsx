import { useState } from 'react';
import { Text, View } from 'react-native';
import { TabBar, useMonokNative } from '@monok-ui/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [tab, setTab] = useState('home');

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <Text style={{ color: tokens.colors.fgPrimary }}>Current tab: {tab}</Text>
      <TabBar
        aria-label="App"
        value={tab}
        onValueChange={setTab}
        items={[
          { value: 'home', label: 'Home' },
          { value: 'inbox', label: 'Inbox', badge: 3 },
          { value: 'account', label: 'Account' },
        ]}
      />
    </View>
  );
}
