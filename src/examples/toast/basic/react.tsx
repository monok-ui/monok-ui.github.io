import { Button, toast, Toaster } from '@monok-ui/sculpted-solid/react';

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
