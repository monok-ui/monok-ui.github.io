import { useState } from 'react';
import { View } from 'react-native';
import { Button, Tip, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

function BoltIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 7,
          height: 9,
          borderTopWidth: 1.8,
          borderLeftWidth: 1.8,
          borderColor: color,
          transform: [{ skewX: '-22deg' }, { translateX: 1 }, { translateY: 1 }],
        }}
      />
      <View
        style={{
          width: 7,
          height: 9,
          marginTop: -3,
          borderRightWidth: 1.8,
          borderBottomWidth: 1.8,
          borderColor: color,
          transform: [{ skewX: '-22deg' }, { translateX: -1 }, { translateY: -1 }],
        }}
      />
    </View>
  );
}

export default function Example() {
  const { tokens } = useMonokNative();
  const [open, setOpen] = useState(false);

  return (
    <Tip
      open={open}
      onOpenChange={setOpen}
      target={<Button variant="surface">Quick filter</Button>}
      icon={<BoltIcon color={tokens.colors.fgSecondary} />}
      title="Filter with one key"
      description="Press slash anywhere on the page to jump to the search field."
      actions={[{ id: 'got-it', label: 'Got it', onSelect: () => setOpen(false) }]}
    />
  );
}
