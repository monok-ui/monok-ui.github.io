import { useState } from 'react';
import { Text, View } from 'react-native';
import { TabBar, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

function HomeIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 11,
          height: 11,
          borderTopWidth: 1.8,
          borderLeftWidth: 1.8,
          borderColor: color,
          transform: [{ rotate: '45deg' }, { translateY: 2 }],
        }}
      />
      <View
        style={{
          width: 12,
          height: 8,
          marginTop: -4,
          borderWidth: 1.8,
          borderTopWidth: 0,
          borderBottomLeftRadius: 2,
          borderBottomRightRadius: 2,
          borderColor: color,
        }}
      />
    </View>
  );
}

function MailIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 16,
          height: 12,
          borderWidth: 1.8,
          borderRadius: 2,
          borderColor: color,
          overflow: 'hidden',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            width: 10,
            height: 10,
            marginTop: -6,
            borderRightWidth: 1.8,
            borderBottomWidth: 1.8,
            borderColor: color,
            transform: [{ rotate: '45deg' }],
          }}
        />
      </View>
    </View>
  );
}

function UserIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
      <View style={{ width: 7, height: 7, borderRadius: 7, borderWidth: 1.8, borderColor: color }} />
      <View
        style={{
          width: 14,
          height: 6,
          borderTopLeftRadius: 7,
          borderTopRightRadius: 7,
          borderWidth: 1.8,
          borderBottomWidth: 0,
          borderColor: color,
        }}
      />
    </View>
  );
}

export default function Example() {
  const { tokens } = useMonokNative();
  const [tab, setTab] = useState('home');
  const activeColor = tokens.colors.glassAction ?? tokens.colors.actionText;
  const idleColor = tokens.colors.fgPrimary;
  const tint = (value: string) => (tab === value ? activeColor : idleColor);

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <Text style={{ color: tokens.colors.fgPrimary }}>Current tab: {tab}</Text>
      <TabBar
        aria-label="App"
        value={tab}
        onValueChange={setTab}
        items={[
          { value: 'home', label: 'Home', icon: <HomeIcon color={tint('home')} /> },
          { value: 'inbox', label: 'Inbox', badge: 3, icon: <MailIcon color={tint('inbox')} /> },
          { value: 'account', label: 'Account', icon: <UserIcon color={tint('account')} /> },
        ]}
      />
    </View>
  );
}
