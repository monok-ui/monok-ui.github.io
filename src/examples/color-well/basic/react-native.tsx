import { useState } from 'react';
import { Text, View } from 'react-native';
import { ColorWell, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [color, setColor] = useState('#007AFF');

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <ColorWell label="Accent color" value={color} onValueChange={setColor} />
      <Text style={{ fontSize: 13, color: tokens.colors.fgPrimary }}>Accent: {color}</Text>
    </View>
  );
}
