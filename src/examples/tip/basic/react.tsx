import { useState } from 'react';
import { Button, Tip } from '@monok-ui/sculpted-solid/react';

const boltIcon = (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 2 4 11h5l-1 7 8-9h-5z" />
  </svg>
);

export default function TipBasic() {
  const [open, setOpen] = useState(false);

  return (
    <Tip
      open={open}
      onOpenChange={setOpen}
      target={<Button variant="surface">Quick filter</Button>}
      icon={boltIcon}
      title="Filter with one key"
      description="Press slash anywhere on the page to jump to the search field."
      actions={[{ id: 'got-it', label: 'Got it', onSelect: () => setOpen(false) }]}
    />
  );
}
