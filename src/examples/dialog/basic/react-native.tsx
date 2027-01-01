import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Dialog, Input, Select, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const roles = [
  { value: 'viewer', label: 'Can view' },
  { value: 'editor', label: 'Can edit' },
];

export default function Example() {
  const { tokens } = useMonokNative();
  const [email, setEmail] = useState('');
  const [invited, setInvited] = useState('');

  return (
    <View style={{ gap: 16, alignItems: 'flex-start' }}>
      <Dialog
        title="Invite a teammate"
        description="They get an email with a link to this project."
        trigger={<Button>Invite</Button>}
        onOpenChange={(open) => {
          if (!open) return;
          setEmail('');
          setInvited('');
        }}
        footer={({ close }) => (
          <Button
            disabled={!email}
            onPress={() => {
              setInvited(email);
              close();
            }}
          >
            Send invite
          </Button>
        )}
      >
        <Input
          label="Email"
          value={email}
          onValueChange={setEmail}
          inputProps={{ keyboardType: 'email-address', autoCapitalize: 'none' }}
        />
        <Select label="Access" items={roles} defaultValue="viewer" />
      </Dialog>
      <Text aria-live="polite" style={{ color: tokens.colors.fgPrimary }}>
        {invited ? `Invited ${invited}` : null}
      </Text>
    </View>
  );
}
