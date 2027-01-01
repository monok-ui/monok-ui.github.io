import { useState } from 'react';
import { Text, View } from 'react-native';
import { useMonokNative, WheelDatePicker } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [value, setValue] = useState('09:30');

  return (
    <View style={{ gap: 10, width: '100%', maxWidth: 260 }}>
      <WheelDatePicker aria-label="Reminder time" mode="time" minuteStep={5} value={value} onValueChange={setValue} />
      <Text style={{ fontSize: 13, color: tokens.colors.fgPrimary }}>Value: {value}</Text>
    </View>
  );
}
