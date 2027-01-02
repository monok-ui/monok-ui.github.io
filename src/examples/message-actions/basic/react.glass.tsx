import { useState } from 'react';
import { MessageActions } from '@monok-ui/liquid-glass/react';

const answers = ['Low tide is at 16:42.', 'At 16:42 on Saturday.'];

export default function Example() {
  const [shown, setShown] = useState(0);

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <p style={{ margin: 0 }}>{answers[shown]}</p>
      <MessageActions
        text={answers[shown]}
        onRegenerate={() => setShown((shown + 1) % answers.length)}
        defaultFeedback={null}
        branch={{ index: shown, count: answers.length, onChange: setShown }}
      />
    </div>
  );
}
