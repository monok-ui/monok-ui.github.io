import { useState } from 'react';
import { Button, Progress } from '@monok-ui/sculpted-solid/react';

export default function ProgressBasic() {
  const [done, setDone] = useState(3);

  return (
    <div style={{ display: 'grid', gap: 20, justifyItems: 'start', width: 280 }}>
      <Progress label="Uploading" value={done} max={8} valueText={`${done} of 8 files`} style={{ width: '100%' }} />
      <Button variant="surface" onClick={() => setDone((done + 1) % 9)}>
        Next file
      </Button>
    </div>
  );
}
