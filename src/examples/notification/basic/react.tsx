import { Button, Notification } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Button onClick={() => Notification.success({ message: 'Saved', description: 'Your changes are live.' })}>
        Save changes
      </Button>
      <Button
        onClick={() =>
          Notification.error({
            message: 'Upload failed',
            description: 'Check your connection and try again.',
            duration: 0,
            position: 'topRight',
          })
        }
      >
        Show error
      </Button>
    </div>
  );
}
