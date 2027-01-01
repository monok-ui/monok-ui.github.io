import { useState } from 'react';
import { Button, Notification } from '@monok-ui/sculpted-solid/react';

const mailIcon = (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="3.5" width="14" height="11" rx="2" />
    <path d="m2.5 4.5 6.5 5 6.5-5" />
  </svg>
);

export default function NotificationBasic() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="surface" onClick={() => setOpen(true)}>
        Show notification
      </Button>
      <Notification
        open={open}
        onOpenChange={setOpen}
        icon={mailIcon}
        title="Dana"
        time="now"
        description="The draft looks ready to send."
        durationMs={4000}
        onPress={() => setOpen(false)}
      />
    </>
  );
}
