import { useState } from 'react';
import { Button, Notification } from '@monok-ui/react-native';

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="surface" onPress={() => setOpen(true)}>
        Show notification
      </Button>
      <Notification
        open={open}
        onOpenChange={setOpen}
        title="Dana"
        time="now"
        description="The draft looks ready to send."
        onPress={() => setOpen(false)}
      />
    </>
  );
}
