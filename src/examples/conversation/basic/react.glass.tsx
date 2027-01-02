import { useEffect, useState } from 'react';
import { Composer, Conversation, Markdown, Message } from '@monok-ui/liquid-glass/react';

const ANSWER = 'The Moon pulls the sea towards it, and on the far side of the Earth the water is left behind. That makes **two bulges**, and every coast turns through both in a day.';

export default function Example() {
  const [turns, setTurns] = useState([
    { from: 'user' as const, text: 'When is low tide on Saturday?' },
    { from: 'assistant' as const, text: 'At **16:42**. The sand is widest for about three hours around it.' },
  ]);
  // How much of the answer has arrived. Your model takes the place of this timer.
  const [written, setWritten] = useState<number | null>(null);
  const busy = written !== null;

  useEffect(() => {
    if (written === null) return;
    const timer = setTimeout(() => {
      const next = written + 6;
      setTurns((all) => [...all.slice(0, -1), { from: 'assistant', text: ANSWER.slice(0, next) }]);
      setWritten(next < ANSWER.length ? next : null);
    }, 40);
    return () => clearTimeout(timer);
  }, [written]);

  return (
    <div style={{ width: '100%', maxWidth: 520, height: 400 }}>
      <Conversation
        busy={busy}
        footer={
          <Composer
            busy={busy}
            placeholder="Ask about the sea"
            onSend={({ text }) => {
              setTurns((all) => [...all, { from: 'user', text }, { from: 'assistant', text: '' }]);
              setWritten(0);
            }}
            onStop={() => setWritten(null)}
          />
        }
      >
        {turns.map((turn, index) => {
          const writing = busy && index === turns.length - 1;
          return (
            <Message key={index} from={turn.from} pending={writing && !turn.text}>
              {turn.from === 'user' ? turn.text : <Markdown text={turn.text} streaming={writing} />}
            </Message>
          );
        })}
      </Conversation>
    </div>
  );
}
