import { Glass, Progress } from '@monok-ui/liquid-glass/react';

export default function Example() {
  return (
    <Glass variant="regular" style={{ display: 'grid', gap: 18, width: 250, padding: '24px 24px', borderRadius: 24 }}>
      <Progress aria-label="Uploading" value={0.4} />
      <Progress aria-label="Connecting" />
    </Glass>
  );
}
