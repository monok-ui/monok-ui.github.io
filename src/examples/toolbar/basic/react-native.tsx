import { useState } from 'react';
import { Text, View } from 'react-native';
import { Toolbar, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [last, setLast] = useState('Bold');

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <Toolbar
        aria-label="Formatting"
        onSelect={(id) => setLast(id)}
        items={[
          [
            { id: 'bold', label: 'Bold', pressed: bold, onSelect: () => setBold((on) => !on) },
            { id: 'italic', label: 'Italic', pressed: italic, onSelect: () => setItalic((on) => !on) },
          ],
          'spacer',
          [{ id: 'share', label: 'Share' }],
        ]}
      />
      <Text style={{ color: tokens.colors.fgPrimary }}>Last action: {last}</Text>
    </View>
  );
}
