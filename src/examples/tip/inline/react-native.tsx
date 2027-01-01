import { useState } from 'react';
import { View } from 'react-native';
import { Button, Tip, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

function SparkIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: 2, height: 14, borderRadius: 1, backgroundColor: color }} />
      <View style={{ position: 'absolute', width: 14, height: 2, borderRadius: 1, backgroundColor: color }} />
      <View
        style={{
          position: 'absolute',
          width: 2,
          height: 11,
          borderRadius: 1,
          backgroundColor: color,
          transform: [{ rotate: '45deg' }],
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 2,
          height: 11,
          borderRadius: 1,
          backgroundColor: color,
          transform: [{ rotate: '-45deg' }],
        }}
      />
    </View>
  );
}

export default function Example() {
  const { tokens } = useMonokNative();
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <View style={{ alignItems: 'flex-start' }}>
        <Button variant="surface" onPress={() => setOpen(true)}>
          Show tip again
        </Button>
      </View>
    );
  }

  return (
    <View style={{ maxWidth: 280 }}>
      <Tip
        inline
        open={open}
        onOpenChange={setOpen}
        icon={<SparkIcon color={tokens.colors.fgSecondary} />}
        title="Pin frequent lists"
        description="Drag a list to the top of the sidebar to keep it in view."
        actions={[{ id: 'dismiss', label: 'Dismiss', onSelect: () => setOpen(false) }]}
      />
    </View>
  );
}
