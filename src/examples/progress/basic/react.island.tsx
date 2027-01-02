import { useState } from 'react';
import { Button, Progress } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [percent, setPercent] = useState(40);
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 320 }}>
      <Progress percent={percent} aria-label="Upload progress" wave />
      <Progress percent={72} tone="pink" size="small" infoFormat={(p) => `${Math.round(p)}% synced`} aria-label="Sync progress" />
      <div>
        <Button onClick={() => setPercent((p) => (p >= 100 ? 0 : p + 20))}>Advance</Button>
      </div>
    </div>
  );
}
