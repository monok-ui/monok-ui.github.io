import { Button, Dialog } from '@monok-ui/react';

export default function DialogSheet() {
  return (
    <Dialog
      presentation="sheet"
      title="Share"
      description="Anyone with the link can view this board."
      trigger={<Button variant="surface">Open sheet</Button>}
      footer={({ close }) => <Button onClick={close}>Copy link</Button>}
    />
  );
}
