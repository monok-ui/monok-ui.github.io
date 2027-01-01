import { useState } from 'react';
import { Button, Checkbox, Input, Select, Switch } from '@monok-ui/sculpted-solid/react';

const topics = [
  { value: 'billing', label: 'Billing' },
  { value: 'bug', label: 'Something is broken' },
];

export default function FormNative() {
  const [sent, setSent] = useState('');

  return (
    <form
      style={{ display: 'grid', gap: 16 }}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)), null, 2));
      }}
      onReset={() => setSent('')}
    >
      <Input label="Name" name="name" required />
      <Select label="Topic" name="topic" items={topics} defaultValue="bug" />
      <Switch label="Reply by email" name="reply" defaultChecked />
      <Checkbox label="I read the help page" name="read" required />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <Button type="submit">Send</Button>
        <Button type="reset" variant="ghost">
          Reset
        </Button>
      </div>
      <output style={{ whiteSpace: 'pre-wrap' }}>{sent}</output>
    </form>
  );
}
