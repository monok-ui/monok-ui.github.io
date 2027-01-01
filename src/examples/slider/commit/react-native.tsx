import { useState } from 'react';
import { Text, View } from 'react-native';
import { Slider, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [saved, setSaved] = useState(300);

  return (
    <View style={{ gap: 12 }}>
      <Slider
        label="Highest price"
        showValue
        min={100}
        max={1000}
        step={50}
        defaultValue={saved}
        onValueCommit={setSaved}
        formatValue={(value) => `$${value}`}
      />
      <Text aria-live="polite" style={{ color: tokens.colors.fgPrimary }}>
        Searching up to ${saved}
      </Text>
    </View>
  );
}
