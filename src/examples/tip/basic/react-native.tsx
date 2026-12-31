import { useState } from 'react';
import { Button, Tip } from '@monok-ui/react-native';

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <Tip
      open={open}
      onOpenChange={setOpen}
      target={<Button variant="surface">Quick filter</Button>}
      title="Filter with one key"
      description="Press slash anywhere on the page to jump to the search field."
      actions={[{ id: 'got-it', label: 'Got it', onSelect: () => setOpen(false) }]}
    />
  );
}
