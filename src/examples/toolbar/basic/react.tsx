import { useState } from 'react';
import { Toolbar } from '@monok-ui/sculpted-solid/react';

export default function ToolbarBasic() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [last, setLast] = useState('Bold');

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <Toolbar
        aria-label="Formatting"
        onSelect={(id) => setLast(id)}
        items={[
          [
            { id: 'bold', label: 'Bold', pressed: bold, onSelect: () => setBold((on) => !on) },
            { id: 'italic', label: 'Italic', pressed: italic, onSelect: () => setItalic((on) => !on) },
          ],
          'spacer',
          [{ id: 'share', label: 'Share' }],
        ]}
      />
      <p style={{ margin: 0 }}>Last action: {last}</p>
    </div>
  );
}
