import { View } from 'react-native';
import { Avatar } from '@monok-ui/react-native';

export default function Example() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Grace Hopper" src="https://example.com/grace.jpg" />
      <Avatar name="Alan Turing" size="lg" />
    </View>
  );
}
