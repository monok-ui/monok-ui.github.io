import { useState } from 'react';
import { View } from 'react-native';
import { Alert, Button } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <View style={{ alignItems: 'flex-start' }}>
        <Button variant="surface" onPress={() => setOpen(true)}>
          Show the message again
        </Button>
      </View>
    );
  }
  return (
    <Alert title="Import finished" tone="success" onClose={() => setOpen(false)}>
      All 248 contacts are in your list.
    </Alert>
  );
}
