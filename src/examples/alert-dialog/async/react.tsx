import { AlertDialog, Button, toast, Toaster } from '@monok-ui/sculpted-solid/react';

const leaveTeam = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));

export default function AlertDialogAsync() {
  return (
    <>
      <AlertDialog
        trigger={<Button variant="surface">Leave team</Button>}
        title="Leave the design team?"
        description="You need a new invitation to come back."
        confirmLabel="Leave"
        onConfirm={async () => {
          await leaveTeam();
          toast('You left the team');
        }}
        onError={() => toast.error('That did not work. Try again.')}
      />
      <Toaster />
    </>
  );
}
