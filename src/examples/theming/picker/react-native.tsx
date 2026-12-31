import { useState } from 'react';
import { View } from 'react-native';
import { Button, Checkbox, Input, MonokNativeProvider, Select, Switch } from '@monok-ui/react-native';

const presets = [
  { value: 'crisp', label: 'Crisp' },
  { value: 'matte', label: 'Matte' },
  { value: 'warm', label: 'Warm' },
];

export default function Example() {
  const [preset, setPreset] = useState('warm');
  const [dark, setDark] = useState(false);

  return (
    <MonokNativeProvider preset={preset} mode={dark ? 'dark' : 'light'}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 18, padding: 24 }}>
        <Select label="Preset" items={presets} value={preset} onValueChange={setPreset} />
        <Switch label="Dark" checked={dark} onCheckedChange={setDark} />
        <Input label="Table for" defaultValue="Sam" />
        <Checkbox label="Window seat" defaultChecked />
        <Button>Reserve</Button>
      </View>
    </MonokNativeProvider>
  );
}
