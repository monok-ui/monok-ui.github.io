import { useState } from 'react';
import { Background, Card, Select } from '@monok-ui/cozy-island/react';
import type { BackgroundType } from '@monok-ui/cozy-island/react';

const PATTERNS: { key: BackgroundType; label: string }[] = [
  { key: 'default', label: 'Cream dots' },
  { key: 'grid', label: 'Grid' },
  { key: 'sprinkles', label: 'Sprinkles' },
  { key: 'dots-teal', label: 'Teal dots' },
];

export default function Example() {
  const [pattern, setPattern] = useState<BackgroundType>('default');

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Select
        aria-label="Background pattern"
        options={PATTERNS}
        value={pattern}
        onChange={(key) => setPattern(key as BackgroundType)}
      />
      <Background type={pattern} style={{ padding: 24, borderRadius: 12 }}>
        <Card>Preview content over the wallpaper.</Card>
      </Background>
    </div>
  );
}
