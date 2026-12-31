import { View } from 'react-native';
import { Badge } from '@monok-ui/react-native';

export default function Example() {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Badge>Draft</Badge>
      <Badge tone="accent">New</Badge>
      <Badge tone="success">Paid</Badge>
      <Badge tone="solid">Open</Badge>
      <Badge tone="ink">Archived</Badge>
    </View>
  );
}
