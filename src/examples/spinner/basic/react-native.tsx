import { View } from 'react-native';
import { Spinner } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
      <Spinner size="sm" label="Loading comments" />
      <Spinner label="Loading messages" />
      <Spinner size="lg" label="Loading the map" />
    </View>
  );
}
