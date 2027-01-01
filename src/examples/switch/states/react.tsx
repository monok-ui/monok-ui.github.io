import { Switch } from '@monok-ui/sculpted-solid/react';

export default function SwitchStates() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Switch label="Sync over Wi-Fi" defaultChecked />
      <Switch label="Sync over mobile data" />
      <Switch label="Managed by your company" defaultChecked disabled />
    </div>
  );
}
