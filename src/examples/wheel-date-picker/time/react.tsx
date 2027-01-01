import { useState } from 'react';
import { WheelDatePicker } from '@monok-ui/sculpted-solid/react';

export default function WheelDatePickerTime() {
  const [value, setValue] = useState('09:30');

  return (
    <div style={{ display: 'grid', gap: 10, maxWidth: 260, width: '100%' }}>
      <WheelDatePicker
        aria-label="Reminder time"
        mode="time"
        minuteStep={5}
        value={value}
        onValueChange={setValue}
      />
      <span style={{ fontSize: 13 }}>Value: {value}</span>
    </div>
  );
}
