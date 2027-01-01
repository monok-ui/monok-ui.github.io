import { Button, Separator } from '@monok-ui/sculpted-solid/react';

export default function SeparatorBasic() {
  return (
    <div style={{ display: 'grid', gap: 16, width: 260 }}>
      <Button>Continue with email</Button>
      <Separator label="or" />
      <Button variant="surface">Continue with a passkey</Button>
    </div>
  );
}
