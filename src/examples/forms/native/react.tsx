import { useState } from 'react';
import { Button, Checkbox, Input, Select, Switch } from '@monok-ui/cozy-island/react';

const topics = [
  { key: 'billing', label: 'Billing' },
  { key: 'bug', label: 'Something is broken' },
];

export default function FormNative() {
  const [topic, setTopic] = useState('bug');
  const [read, setRead] = useState(false);
  const [reply, setReply] = useState(true);
  const [sent, setSent] = useState('');

  return (
    <form
      style={{ display: 'grid', gap: 16 }}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)), null, 2));
      }}
      onReset={() => {
        setSent('');
        setTopic('bug');
        setRead(false);
        setReply(true);
      }}
    >
      <Input aria-label="Name" name="name" required placeholder="Name" />
      <Select aria-label="Topic" options={topics} value={topic} onChange={setTopic} />
      <input type="hidden" name="topic" value={topic} />
      <Switch aria-label="Reply by email" checked={reply} onChange={setReply} />
      <input type="hidden" name="reply" value={reply ? 'on' : ''} />
      <Checkbox value={read ? ['read'] : []} onChange={(next) => setRead(next.includes('read'))} options={[{ label: 'I read the help page', value: 'read' }]} />
      <input type="hidden" name="read" value={read ? 'on' : ''} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <Button type="primary" htmlType="submit" disabled={!read}>Send</Button>
        <Button htmlType="reset">Reset</Button>
      </div>
      <output style={{ whiteSpace: 'pre-wrap' }}>{sent}</output>
    </form>
  );
}
