import { useState } from 'react';
import { View } from 'react-native';
import { Button, Tip } from '@monok-ui/react-native';

export default function Example() {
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
        title="Pin frequent lists"
        description="Drag a list to the top of the sidebar to keep it in view."
        actions={[{ id: 'dismiss', label: 'Dismiss', onSelect: () => setOpen(false) }]}
      />
    </View>
  );
}
