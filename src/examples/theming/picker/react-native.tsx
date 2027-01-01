import { useState } from 'react';
import { View } from 'react-native';
import { Button, Checkbox, Input, Select, Switch, Theme } from '@monok-ui/sculpted-solid/react-native';

const presets = [
  { value: 'crisp', label: 'Crisp' },
  { value: 'matte', label: 'Matte' },
  { value: 'warm', label: 'Warm' },
];

export default function Example() {
  const [preset, setPreset] = useState('warm');
  const [dark, setDark] = useState(false);

  return (
    <Theme preset={preset} mode={dark ? 'dark' : 'light'}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 18, padding: 24 }}>
        <Select label="Preset" items={presets} value={preset} onValueChange={setPreset} />
        <Switch label="Dark" checked={dark} onCheckedChange={setDark} />
        <Input label="Table for" defaultValue="Sam" />
        <Checkbox label="Window seat" defaultChecked />
        <Button>Reserve</Button>
      </View>
    </Theme>
  );
}
