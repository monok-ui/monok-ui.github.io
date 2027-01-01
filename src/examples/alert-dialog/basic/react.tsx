import { useState } from 'react';
import { AlertDialog, Button } from '@monok-ui/sculpted-solid/react';

export default function AlertDialogBasic() {
  const [deleted, setDeleted] = useState(false);

  return (
    <AlertDialog
      trigger={
        <Button variant="surface" disabled={deleted}>
          {deleted ? 'Project deleted' : 'Delete project'}
        </Button>
      }
      title="Delete this project?"
      description="Its 14 files go too. This cannot be undone."
      confirmLabel="Delete"
      destructive
      onConfirm={() => setDeleted(true)}
    />
  );
}
