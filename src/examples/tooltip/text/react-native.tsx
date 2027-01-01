import { Pressable, Text, View } from 'react-native';
import { Tooltip, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
      <Text style={{ color }}>Deployed</Text>
      <Tooltip content="26 December 2026, 14:05 UTC" side="bottom">
        <Pressable>
          <Text style={{ color, textDecorationLine: 'underline' }}>20 minutes ago</Text>
        </Pressable>
      </Tooltip>
      <Text style={{ color }}>by Dana.</Text>
    </View>
  );
}
