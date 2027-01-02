import { useState } from 'react';
import { Message } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [question, setQuestion] = useState('When is low tide on Saturday?');
  const [failed, setFailed] = useState(true);

  return (
    <div style={{ display: 'grid', gap: 20, width: '100%', maxWidth: 460 }}>
      <Message from="user" onEdit={setQuestion}>
        {question}
      </Message>
      <Message from="assistant" error={failed && 'The connection was lost.'} onRetry={() => setFailed(false)}>
        {failed ? 'On Saturday, low tide is' : 'On Saturday, low tide is at 16:42.'}
      </Message>
    </div>
  );
}
