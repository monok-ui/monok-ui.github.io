import { useState } from 'react';
import { DatePicker, type DatePickerValue } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [date, setDate] = useState<DatePickerValue>('2026-06-15');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 280 }}>
      <span style={{ fontWeight: 600 }}>Departure date</span>
      <DatePicker
        value={date}
        onChange={setDate}
        allowClear
        aria-label="Departure date"
        style={{ width: '100%' }}
      />
      <span style={{ fontSize: 13 }}>
        Selected: {typeof date === 'string' ? date : 'None'}
      </span>
    </div>
  );
}
