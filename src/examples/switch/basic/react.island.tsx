import { useId, useState } from 'react';
import { Switch } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [enabled, setEnabled] = useState(true);
  const labelId = useId();
  const compactId = useId();

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 300 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span id={labelId}>Daily reminders</span>
        <Switch
          checked={enabled}
          onChange={setEnabled}
          aria-labelledby={labelId}
          checkedChildren="On"
          unCheckedChildren="Off"
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span id={compactId}>Compact view</span>
        <Switch size="small" defaultChecked={false} aria-labelledby={compactId} />
      </div>
    </div>
  );
}
