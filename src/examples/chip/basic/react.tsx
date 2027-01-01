import { useState } from 'react';
import { Button, Chip } from '@monok-ui/sculpted-solid/react';

const initialTopics = ['Design', 'Motion', 'Layout'];

export default function ChipBasic() {
  const [selected, setSelected] = useState<Record<string, boolean>>({ Design: true });
  const [topics, setTopics] = useState(initialTopics);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <Chip>Read-only</Chip>
      {topics.map((topic) => (
        <Chip
          key={topic}
          selected={Boolean(selected[topic])}
          onSelectedChange={(next) => setSelected((prev) => ({ ...prev, [topic]: next }))}
          onRemove={() => setTopics((prev) => prev.filter((item) => item !== topic))}
        >
          {topic}
        </Chip>
      ))}
      {topics.length < initialTopics.length ? (
        <Button variant="ghost" onClick={() => setTopics(initialTopics)}>
          Reset
        </Button>
      ) : null}
    </div>
  );
}
