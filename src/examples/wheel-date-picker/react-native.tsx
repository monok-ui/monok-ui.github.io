import { useState } from 'react';
import { WheelDatePicker } from '@monok-ui/react-native';

export default function Example() {
  const [value, setValue] = useState('2027-01-15');
  return <WheelDatePicker aria-label="Arrival date" mode="date" value={value} onValueChange={setValue} />;
}
