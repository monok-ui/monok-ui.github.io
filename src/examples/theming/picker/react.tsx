import { useState } from 'react';
import { Button, Card, Checkbox, Input, Select, Switch, Theme } from '@monok-ui/sculpted-solid/react';

const presets = [
  { value: 'crisp', label: 'Crisp' },
  { value: 'matte', label: 'Matte' },
  { value: 'warm', label: 'Warm' },
];

export default function ThemePicker() {
  const [preset, setPreset] = useState('warm');
  const [dark, setDark] = useState(false);

  return (
    <Theme preset={preset} mode={dark ? 'dark' : 'light'}>
      <Card title="Reserve a table" headingLevel={2} style={{ width: 'min(100%, 340px)' }}>
        <div style={{ display: 'grid', gap: 18 }}>
          <Select label="Preset" items={presets} value={preset} onValueChange={setPreset} />
          <Switch label="Dark" checked={dark} onCheckedChange={setDark} />
          <Input label="Table for" defaultValue="Sam" />
          <Checkbox label="Window seat" defaultChecked />
          <Button>Reserve</Button>
        </div>
      </Card>
    </Theme>
  );
}
