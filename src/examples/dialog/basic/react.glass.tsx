import { useState } from 'react';
import { Button, Dialog } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button destructive onClick={() => setOpen(true)}>
        Delete...
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Delete Notes?"
        description="This item will be deleted immediately. You can't undo this action."
        actions={
          <>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button destructive onClick={() => setOpen(false)}>
              Delete
            </Button>
          </>
        }
      />
    </>
  );
}
