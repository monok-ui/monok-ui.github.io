import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Sidebar, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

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
  const { tokens } = useMonokNative();
  const [page, setPage] = useState('inbox');
  const [open, setOpen] = useState(false);

  return (
    <Sidebar label="Mailboxes" groups={groups} value={page} onValueChange={setPage} open={open} onOpenChange={setOpen}>
      <View style={{ gap: 12, padding: 16, alignItems: 'flex-start' }}>
        <Button variant="surface" size="sm" onPress={() => setOpen((shown) => !shown)}>
          {open ? 'Hide menu' : 'Show menu'}
        </Button>
        <Text style={{ color: tokens.colors.fgPrimary }}>Viewing: {page}</Text>
      </View>
    </Sidebar>
  );
}
