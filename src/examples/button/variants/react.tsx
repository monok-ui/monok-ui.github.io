import { Button } from '@monok-ui/sculpted-solid/react';

export default function ButtonVariants() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Button>Publish</Button>
      <Button variant="ink">Invite</Button>
      <Button variant="surface">Preview</Button>
      <Button variant="ghost">Discard</Button>
      <Button variant="danger">Delete</Button>
    </div>
  );
}
