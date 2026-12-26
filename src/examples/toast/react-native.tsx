import { Button, Toaster, toast } from '@monok-ui/react-native';

function archive() {
  toast('Message archived', {
    action: { label: 'Undo', onClick: () => toast.success('Message restored') },
  });
}

export default function Example() {
  return (
    <>
      <Button onPress={archive}>Archive message</Button>
      <Toaster />
    </>
  );
}
