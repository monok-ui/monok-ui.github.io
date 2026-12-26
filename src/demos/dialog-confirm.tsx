import { useState } from 'react';
import { Button, Dialog } from '@monok-ui/react';

export default function DialogConfirm() {
  const [deleted, setDeleted] = useState(false);

  return (
    <Dialog
      title="Delete this project?"
      description="Its 14 files go too. This cannot be undone."
      closeOnBackdrop={false}
      trigger={
        <Button variant="surface" disabled={deleted}>
          {deleted ? 'Project deleted' : 'Delete project'}
        </Button>
      }
      footer={({ close }) => (
        <>
          <Button variant="ghost" onClick={close}>
            Keep project
          </Button>
          <Button
            variant="ink"
            onClick={() => {
              setDeleted(true);
              close();
            }}
          >
            Delete project
          </Button>
        </>
      )}
    />
  );
}
