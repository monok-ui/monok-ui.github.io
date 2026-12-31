import { useState } from 'react';
import { Button, Checkbox, Input, MonokProvider, Select, Switch } from '@monok-ui/react';

const presets = [
  { value: 'crisp', label: 'Crisp' },
  { value: 'matte', label: 'Matte' },
  { value: 'warm', label: 'Warm' },
];

export default function ThemePicker() {
  const [preset, setPreset] = useState('warm');
  const [dark, setDark] = useState(false);

  return (
    <MonokProvider
      preset={preset}
      mode={dark ? 'dark' : 'light'}
      style={{
        display: 'grid',
        gap: 18,
        width: 'min(100%, 340px)',
        padding: 24,
        borderRadius: 'var(--mk-solid-radius-card)',
        background: 'var(--mk-solid-surface)',
        color: 'var(--mk-solid-fg-primary)',
      }}
    >
      <Select label="Preset" items={presets} value={preset} onValueChange={setPreset} />
      <Switch label="Dark" checked={dark} onCheckedChange={setDark} />
      <Input label="Table for" defaultValue="Sam" />
      <Checkbox label="Window seat" defaultChecked />
      <Button>Reserve</Button>
    </MonokProvider>
  );
}
