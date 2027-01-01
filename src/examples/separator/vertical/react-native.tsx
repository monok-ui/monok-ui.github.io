import { Text, View } from 'react-native';
import { Separator, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;

  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <Text style={{ color }}>12 photos</Text>
      <Separator orientation="vertical" />
      <Text style={{ color }}>3 videos</Text>
    </View>
  );
}
