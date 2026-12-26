import { Button, Toaster, toast } from '@monok-ui/react';

export default function ToastBasic() {
  return (
    <>
      <Button
        onClick={() =>
          toast('Message archived', {
            action: { label: 'Undo', onClick: () => toast.success('Message restored') },
          })
        }
      >
        Archive message
      </Button>
      <Toaster />
    </>
  );
}
