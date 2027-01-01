import { useState } from 'react';
import { Button, Tip } from '@monok-ui/sculpted-solid/react';

const sparkIcon = (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 2.5v3m0 9v3M2.5 10h3m9 0h3m-2.8-5.2-2.1 2.1M7.4 12.6l-2.1 2.1m0-9.9 2.1 2.1m5.2 5.2 2.1 2.1" />
  </svg>
);

export default function TipInline() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <Button variant="surface" onClick={() => setOpen(true)}>
        Show tip again
      </Button>
    );
  }

  return (
    <div style={{ maxWidth: 280 }}>
      <Tip
        inline
        open={open}
        onOpenChange={setOpen}
        icon={sparkIcon}
        title="Pin frequent lists"
        description="Drag a list to the top of the sidebar to keep it in view."
        actions={[
          { id: 'dismiss', label: 'Dismiss', onSelect: () => setOpen(false) },
        ]}
      />
    </div>
  );
}
