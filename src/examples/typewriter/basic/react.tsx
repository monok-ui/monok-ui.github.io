import { useState } from 'react';
import { Button, Card, Typewriter } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);

  const replay = () => {
    setDone(false);
    setRun((n) => n + 1);
  };

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Card>
        <p style={{ margin: 0, minHeight: 48 }}>
          <Typewriter speed={45} trigger={run} onDone={() => setDone(true)}>
            Fresh bread comes out of the oven at <strong>8:00 AM</strong>.
          </Typewriter>
        </p>
      </Card>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Button onClick={replay}>Replay</Button>
        <span>{done ? 'Finished' : 'Typing...'}</span>
      </div>
    </div>
  );
}
