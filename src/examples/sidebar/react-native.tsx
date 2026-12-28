import { useState } from 'react';
import { Button, Sidebar } from '@monok-ui/react-native';

const groups = [
  {
    label: 'Mailboxes',
    collapsible: true,
    items: [
      { value: 'inbox', label: 'Inbox', badge: 4 },
      { value: 'drafts', label: 'Drafts' },
      { value: 'sent', label: 'Sent' },
    ],
  },
];

export default function Example() {
  const [page, setPage] = useState('inbox');
  const [open, setOpen] = useState(false);

  return (
    <Sidebar label="Mailboxes" groups={groups} value={page} onValueChange={setPage} open={open} onOpenChange={setOpen}>
      <Button variant="surface" size="sm" onPress={() => setOpen((shown) => !shown)}>
        {open ? 'Hide menu' : 'Show menu'}
      </Button>
    </Sidebar>
  );
}
