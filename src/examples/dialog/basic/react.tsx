import { useState } from 'react';
import { Button, Dialog, Input, Select } from '@monok-ui/sculpted-solid/react';

const roles = [
  { value: 'viewer', label: 'Can view' },
  { value: 'editor', label: 'Can edit' },
];

export default function DialogBasic() {
  const [invited, setInvited] = useState('');

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <Dialog
        title="Invite a teammate"
        description="They get an email with a link to this project."
        trigger={<Button>Invite</Button>}
        onOpenChange={(open) => open && setInvited('')}
      >
        {({ close }) => (
          <form
            style={{ display: 'grid', gap: 16 }}
            onSubmit={(event) => {
              event.preventDefault();
              setInvited(String(new FormData(event.currentTarget).get('email')));
              close();
            }}
          >
            <Input label="Email" name="email" type="email" required />
            <Select label="Access" name="access" items={roles} defaultValue="viewer" />
            <Button type="submit">Send invite</Button>
          </form>
        )}
      </Dialog>
      <span role="status">{invited ? `Invited ${invited}` : null}</span>
    </div>
  );
}
