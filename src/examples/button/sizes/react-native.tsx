import { View } from 'react-native';
import { Button } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
    </View>
  );
}
