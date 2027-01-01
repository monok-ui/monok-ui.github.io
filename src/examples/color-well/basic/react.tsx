import { useState } from 'react';
import { ColorWell } from '@monok-ui/sculpted-solid/react';

export default function ColorWellBasic() {
  const [color, setColor] = useState('#007AFF');

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <ColorWell label="Accent color" value={color} onValueChange={setColor} />
      <span style={{ fontSize: 13 }}>Accent: {color}</span>
    </div>
  );
}
