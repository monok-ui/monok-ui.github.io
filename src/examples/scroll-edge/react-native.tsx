import { ScrollView, Text, View } from 'react-native';
import { ScrollEdge } from '@monok-ui/react-native';

const rows = Array.from({ length: 12 }, (_, index) => `Note ${index + 1}`);

export default function Example() {
  return (
    <View style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
      <ScrollView>
        {rows.map((row) => (
          <Text key={row}>{row}</Text>
        ))}
      </ScrollView>
      <ScrollEdge side="top" size={64} />
    </View>
  );
}
