import { useState } from 'react';
import { Button, Sidebar } from '@monok-ui/sculpted-solid/react';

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

export default function SidebarBasic() {
  const [page, setPage] = useState('inbox');
  const [open, setOpen] = useState(true);

  return (
    <div style={{ width: '100%', height: 220, padding: 8, boxSizing: 'border-box' }}>
      <Sidebar
        label="Mailboxes"
        groups={groups}
        value={page}
        onValueChange={setPage}
        open={open}
        onOpenChange={setOpen}
      >
        <div style={{ display: 'grid', gap: 12, padding: 16 }}>
          <Button variant="surface" size="sm" onPress={() => setOpen((shown) => !shown)}>
            {open ? 'Hide menu' : 'Show menu'}
          </Button>
          <p style={{ margin: 0 }}>Viewing: {page}</p>
        </div>
      </Sidebar>
    </div>
  );
}
