import { useState } from 'react';
import { Composer } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [hint, setHint] = useState('Ask about the sea');

  return (
    <Composer
      attachable
      maxFiles={3}
      accept="image/*,.pdf"
      placeholder={hint}
      onSend={({ text, files }) => setHint(`Sent "${text}" with ${files.length} files`)}
      style={{ width: '100%', maxWidth: 460 }}
    />
  );
}
