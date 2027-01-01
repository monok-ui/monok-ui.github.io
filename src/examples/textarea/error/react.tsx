import { useState } from 'react';
import { Button, Textarea } from '@monok-ui/sculpted-solid/react';

export default function TextareaError() {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Textarea
        label="Why are you leaving?"
        value={reason}
        onValueChange={(next) => {
          setReason(next);
          setError('');
        }}
        error={error}
      />
      <div>
        <Button onClick={() => setError(reason ? '' : 'Write a few words')}>Send</Button>
      </div>
    </div>
  );
}
