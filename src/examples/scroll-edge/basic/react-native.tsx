import { ScrollView, Text, View } from 'react-native';
import { ScrollEdge, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const rows = Array.from({ length: 12 }, (_, index) => `Note ${index + 1}`);

export default function Example() {
  const { tokens } = useMonokNative();

  return (
    <View role="region" aria-label="Notes" style={{ height: 180, overflow: 'hidden' }}>
      <ScrollView contentContainerStyle={{ gap: 12, padding: 16 }}>
        {rows.map((row) => (
          <Text key={row} style={{ color: tokens.colors.fgPrimary }}>
            {row}
          </Text>
        ))}
      </ScrollView>
      <ScrollEdge side="top" size={64} />
    </View>
  );
}
