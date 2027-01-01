import { Button, toast } from '@monok-ui/sculpted-solid/react';

export default function ToastTones() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Button variant="surface" onClick={() => toast.success('Payment received')}>
        Success
      </Button>
      <Button
        variant="surface"
        onClick={() => toast.error('Payment failed', { description: 'The card was declined.' })}
      >
        Error
      </Button>
      <Button variant="surface" onClick={() => toast.info('A new version is ready')}>
        Info
      </Button>
    </div>
  );
}
