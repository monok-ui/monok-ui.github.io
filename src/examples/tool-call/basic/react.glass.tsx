import { useState } from 'react';
import { ToolCall } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [status, setStatus] = useState<'approval' | 'done' | 'denied'>('approval');

  return (
    <ToolCall
      name="look_up_tides"
      title="Look up the tides"
      status={status}
      input={{ station: 'North Beach', day: 'Saturday' }}
      output={status === 'done' ? { low: '16:42', height: 0.3 } : undefined}
      onApprove={() => setStatus('done')}
      onDeny={() => setStatus('denied')}
      style={{ width: '100%', maxWidth: 420 }}
    />
  );
}
