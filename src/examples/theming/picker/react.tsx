import { useState } from 'react';
import { Button, Card, Checkbox, Input, Select, Switch, ThemeProvider } from '@monok-ui/cozy-island/react';

export default function ThemePicker() {
  const [dark, setDark] = useState(false);

  return (
    <ThemeProvider theme={dark ? 'dark' : 'light'} tokens={{ '--mk-island-primary-color': '#3b82f6' }}>
      <Card style={{ width: 'min(100%, 340px)', padding: 20 }}>
        <div style={{ display: 'grid', gap: 18 }}>
          <Switch aria-label="Dark" checked={dark} onChange={setDark} checkedChildren="Dark" unCheckedChildren="Light" />
          <Input aria-label="Table for" defaultValue="Sam" />
          <Checkbox defaultValue={['window']} options={[{ label: 'Window seat', value: 'window' }]} />
          <Button type="primary">Reserve</Button>
        </div>
      </Card>
    </ThemeProvider>
  );
}
