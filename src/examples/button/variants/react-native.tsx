import { View } from 'react-native';
import { Button } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      <Button>Publish</Button>
      <Button variant="ink">Invite</Button>
      <Button variant="surface">Preview</Button>
      <Button variant="ghost">Discard</Button>
      <Button variant="danger">Delete</Button>
    </View>
  );
}
