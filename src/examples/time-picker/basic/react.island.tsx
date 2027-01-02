import { useState } from 'react';
import { TimePicker } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [time, setTime] = useState<string | null>('09:30:00');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 280 }}>
      <span style={{ fontWeight: 600 }}>Reminder time</span>
      <TimePicker
        value={time}
        onChange={setTime}
        format="HH:mm"
        minuteStep={15}
        allowClear
        aria-label="Reminder time"
        style={{ width: '100%' }}
      />
      <span style={{ fontSize: 13 }}>Selected: {time ?? 'None'}</span>
    </div>
  );
}
