import { ScrollView, Text, View } from 'react-native';
import { BackButton, Button, NavigationBar, useScrollOffset } from '@monok-ui/react-native';

export default function Example() {
  const scroll = useScrollOffset();

  return (
    <View style={{ flex: 1 }}>
      <NavigationBar
        title="Inbox"
        subtitle="3 unread"
        largeTitle
        scrollOffset={scroll.scrollOffset}
        leading={<BackButton label="Mailboxes" onPress={() => {}} />}
        trailing={<Button variant="ghost" size="sm" onPress={() => {}}>Edit</Button>}
      />
      <ScrollView onScroll={scroll.onScroll} scrollEventThrottle={scroll.scrollEventThrottle}>
        <Text>Quarterly budget review</Text>
      </ScrollView>
    </View>
  );
}
