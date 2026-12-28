import { useState } from 'react';
import { Toolbar } from '@monok-ui/react-native';

export default function Example() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);

  return (
    <Toolbar
      aria-label="Formatting"
      items={[
        [
          { id: 'bold', label: 'Bold', pressed: bold, onSelect: () => setBold((on) => !on) },
          { id: 'italic', label: 'Italic', pressed: italic, onSelect: () => setItalic((on) => !on) },
        ],
        'spacer',
        [{ id: 'share', label: 'Share' }],
      ]}
    />
  );
}
