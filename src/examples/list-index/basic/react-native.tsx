import { useState } from 'react';
import { Text, View } from 'react-native';
import { ListIndex, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const sections = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
  id: letter.toLowerCase(),
  label: letter,
}));

export default function Example() {
  const { tokens } = useMonokNative();
  const [active, setActive] = useState('a');

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 180 }}>
      <Text style={{ color: tokens.colors.fgPrimary }}>Section: {active.toUpperCase()}</Text>
      <ListIndex
        aria-label="Contact sections"
        items={sections}
        activeId={active}
        onSelect={setActive}
        style={{ height: 160 }}
      />
    </View>
  );
}
