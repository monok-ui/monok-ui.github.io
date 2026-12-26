import { Button, Dialog, Input } from '@monok-ui/react-native';

export default function Example() {
  return (
    <Dialog
      title="Invite a teammate"
      description="They get an email with a link."
      trigger={<Button>Invite</Button>}
      footer={({ close }) => <Button onPress={close}>Send invite</Button>}
    >
      <Input label="Email" />
    </Dialog>
  );
}
