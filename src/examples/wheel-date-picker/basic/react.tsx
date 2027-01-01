import { useState } from 'react';
import { WheelDatePicker } from '@monok-ui/sculpted-solid/react';

export default function WheelDatePickerBasic() {
  const [value, setValue] = useState('2027-01-15');

  return (
    <div style={{ display: 'grid', gap: 10, maxWidth: 280, width: '100%' }}>
      <WheelDatePicker
        aria-label="Arrival date"
        mode="date"
        value={value}
        onValueChange={setValue}
      />
      <span style={{ fontSize: 13 }}>Value: {value}</span>
    </div>
  );
}
