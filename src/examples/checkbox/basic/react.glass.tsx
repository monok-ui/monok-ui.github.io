import { Checkbox, Glass } from '@monok-ui/liquid-glass/react';

const row = { display: 'flex', alignItems: 'center', gap: 10 };

export default function Example() {
  return (
    <Glass variant="regular" style={{ display: 'grid', gap: 12, padding: '16px 20px', borderRadius: 24 }}>
      <label style={row}>
        <Checkbox defaultChecked /> Show hidden files
      </label>
      <label style={row}>
        <Checkbox /> Keep folders on top
      </label>
      <label style={row}>
        <Checkbox indeterminate /> Sync all albums
      </label>
    </Glass>
  );
}
