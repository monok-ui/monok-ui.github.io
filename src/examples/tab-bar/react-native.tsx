import { useState } from 'react';
import { TabBar } from '@monok-ui/react-native';

export default function Example() {
  const [tab, setTab] = useState('home');

  return (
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
  );
}
