import { useState } from 'react';
import { Text, View } from 'react-native';
import { useMonokNative, WheelDatePicker } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [value, setValue] = useState('2027-01-15');

  return (
    <View style={{ gap: 10, width: '100%', maxWidth: 280 }}>
      <WheelDatePicker aria-label="Arrival date" mode="date" value={value} onValueChange={setValue} />
      <Text style={{ fontSize: 13, color: tokens.colors.fgPrimary }}>Value: {value}</Text>
    </View>
  );
}
