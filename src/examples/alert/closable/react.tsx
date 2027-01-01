import { useState } from 'react';
import { Alert, Button } from '@monok-ui/sculpted-solid/react';

export default function AlertClosable() {
  const [open, setOpen] = useState(true);

  if (!open) return <Button variant="surface" onClick={() => setOpen(true)}>Show the message again</Button>;
  return (
    <Alert title="Import finished" tone="success" onClose={() => setOpen(false)}>
      All 248 contacts are in your list.
    </Alert>
  );
}
